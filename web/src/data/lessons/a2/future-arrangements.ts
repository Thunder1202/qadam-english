import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 13 · Present continuous for future arrangements; compared with going to (plans) and will (predictions / decisions now). Builds on units 1 and 7. */

const ARR: Pair = ["A fixed arrangement (date, time, people, tickets) → am / is / are + -ing.", "Aniq kelishuv (sana, vaqt, odamlar, chiptalar) → am / is / are + -ing."];
const TIME: Pair = ["With a future time (tomorrow, on Saturday, next week) the present continuous means the future.", "Kelasi vaqt bilan (tomorrow, on Saturday, next week) present continuous kelasi zamonni bildiradi."];
const GOING: Pair = ["An intention / plan in your head → *going to*.", "Niyat / boshdagi reja → *going to*."];
const WILL: Pair = ["A prediction or a decision now → *will*.", "Bashorat yoki hozirgi qaror → *will*."];
const BE: Pair = ["I → *am*; he / she / it → *is*; you / we / they → *are*.", "I → *am*; he / she / it → *is*; you / we / they → *are*."];

export const lesson: Lesson = {
  id: "a2-future-arrangements",
  n: 13,
  title: ["Present continuous for the future", "Kelasi zamon uchun present continuous"],
  summary: [
    "How to talk about arrangements in your diary: *I'm flying to Istanbul on Monday. We're meeting at six. What are you doing this weekend?*",
    "Kundalikdagi kelishuvlar haqida gapirishni oʻrganasiz: *I'm flying to Istanbul on Monday. We're meeting at six. What are you doing this weekend?*",
  ],
  glossary: { arrangement: "kelishuv", diary: "kundalik", intention: "niyat" },
  sections: [
    sec("what",
      p("You know the **present continuous** for *now* (unit 1). With a future time it talks about **arrangements**: things you have organised with other people, with a time and place.",
        "Siz **present continuous** ni *hozir* uchun bilasiz (1-dars). Kelasi vaqt bilan u **kelishuvlar** haqida gapiradi: boshqalar bilan vaqt va joyi kelishilgan ishlar."),
      ex("I**'m meeting** Aziz at the cinema **at six tonight**.", "Bugun kechqurun soat oltida Aziz bilan kinoteatrda uchrashaman.", ["Time + place + another person → an arrangement.", "Vaqt + joy + boshqa odam → kelishuv."])),
    sec("built",
      formula(["am / is / are + -ing + future time", "am / is / are + -ing + kelasi vaqt"], [
        { form: "+", formula: "subject + am / is / are + -ing + time", example: "We**'re flying** to Bukhara **on Friday**.", uz: "Juma kuni Buxoroga uchamiz." },
        { form: "-", formula: "subject + 'm not / isn't / aren't + -ing", example: "She **isn't coming** to the party **tomorrow**.", uz: "U ertaga bazmga kelmaydi." },
        { form: "?", formula: "What are you doing + time?", example: "**What are you doing this weekend**?", uz: "Bu dam olish kunlari nima qilyapsan?" }])),
    sec("forms",
      table(["Three ways to talk about the future", "Kelajak haqida gapirishning uch yoʻli"], ["Form", "Use", "Example"], [["am / is / are + -ing", "an arrangement (fixed)", "I'm seeing the dentist on Monday."], ["going to", "a plan / intention", "I'm going to learn to swim this summer."], ["will", "a prediction / a decision now", "It will be hot. – OK, I'll take a hat."]])),
    sec("more",
      p("Very common with *go, come, meet, see, visit, leave, arrive, fly, have (a party)*: *My cousins **are arriving** tomorrow.*", "*go, come, meet, see, visit, leave, arrive, fly, have (a party)* bilan juda koʻp ishlatiladi: *My cousins **are arriving** tomorrow.*"),
      tip("Without a time word it means *now*: *I'm playing football* (now). Add the time: *I'm playing football **on Sunday***.", "Vaqt soʻzisiz u *hozir* maʼnosini beradi: *I'm playing football* (hozir). Vaqt qoʻshing: *I'm playing football **on Sunday***.")),
    sec("exceptions",
      warn("Don't use the present continuous for predictions or the weather: *It **will** rain tomorrow*, not *It's raining tomorrow*.", "Bashorat yoki ob-havo uchun present continuous ishlatilmaydi: *It **will** rain tomorrow*, *It's raining tomorrow* emas."),
      p("Timetables (trains, films, lessons) use the present simple: *The train **leaves** at 7.15.*", "Jadvallar (poyezd, film, darslar) present simple bilan: *The train **leaves** at 7.15.*")),
    sec("use",
      table(["My diary for next week", "Kelasi haftalik kundaligim"], ["Day", "Arrangement"], [["Monday", "I'm having a guitar lesson at four."], ["Wednesday", "We're visiting Grandma after school."], ["Friday", "My friends are coming for dinner."], ["Saturday", "We're leaving for the mountains at seven."]])),
    sec("signals",
      words(["tonight / tomorrow", "bugun kechqurun / ertaga"], ["on Saturday", "shanba kuni"], ["next week", "kelasi hafta"], ["this weekend", "bu dam olish kunlari"], ["at six o'clock", "soat oltida"], ["in July", "iyulda"])),
    sec("uzbek",
      diff(["Uzbek uses the future or present ending: *ertaga uchrashamiz*.", "English uses *-ing* + a time for arrangements: *We're meeting tomorrow.*", "Uzbek *nima qilyapsan* and *nima qilmoqchisan* → English *What are you doing on Saturday?*"],
        ["Oʻzbekcha kelasi yoki hozirgi zamon qoʻshimchasi bilan: *ertaga uchrashamiz*.", "Inglizcha kelishuv uchun *-ing* + vaqt: *We're meeting tomorrow.*", "Oʻzbekcha *shanba kuni nima qilyapsan?* → inglizcha *What are you doing on Saturday?*"])),
    sec("mistakes",
      mistake("I meeting my friends tomorrow.", "I**'m** meeting my friends tomorrow.", BE),
      mistake("What do you do this weekend?", "What **are** you **doing** this weekend?", ARR),
      mistake("It's snowing tomorrow.", "It **will snow** tomorrow.", WILL)),
    sec("summary",
      rule("Arrangement with a time → am / is / are + -ing (I'm meeting Aziz on Friday). Plan → going to. Prediction / decision now → will. Timetable → present simple.",
        "Vaqtli kelishuv → am / is / are + -ing (I'm meeting Aziz on Friday). Reja → going to. Bashorat / hozirgi qaror → will. Jadval → present simple.")),
  ],
  exercises: [
    exercise("a2fa-e1", 1, ["Arrangements", "Kelishuvlar"], ["Write the verb in the present continuous.", "Feʼlni present continuous da yozing."], [
      t("a2fa-e1-q1", "I ___ my grandparents on Sunday. (visit)", ["am visiting", "'m visiting"], ARR, ["**am visiting**.", "**am visiting**."], "Yakshanba kuni buvam va buvimnikiga boraman."),
      t("a2fa-e1-q2", "We ___ to Samarkand next Friday. (fly)", ["are flying", "'re flying"], ARR, ["**are flying**.", "**are flying**."], "Kelasi juma Samarqandga uchamiz."),
      t("a2fa-e1-q3", "My sister ___ a party on Saturday. (have)", ["is having", "'s having"], ARR, ["**is having**.", "**is having**."], "Opam shanba kuni bazm qiladi."),
      t("a2fa-e1-q4", "Our guests ___ at seven tonight. (arrive)", ["are arriving", "'re arriving"], ARR, ["**are arriving**.", "**are arriving**."], "Mehmonlarimiz bugun kechqurun soat yettida keladi."),
      t("a2fa-e1-q5", "I ___ to the party tomorrow. I'm ill. (not / go)", ["am not going", "'m not going"], BE, ["**'m not going**.", "**'m not going**."], "Ertaga bazmga bormayman. Kasalman."),
      t("a2fa-e1-q6", "Dad ___ for Tashkent early tomorrow morning. (leave)", ["is leaving", "'s leaving"], ARR, ["**is leaving**.", "**is leaving**."], "Dadam ertaga erta tongda Toshkentga joʻnab ketadi."),
      t("a2fa-e1-q7", "They ___ football after school today. (play)", ["are playing", "'re playing"], ARR, ["**are playing**.", "**are playing**."], "Ular bugun darsdan keyin futbol oʻynashadi."),
    ]),
    exercise("a2fa-e2", 2, ["Questions", "Savollar"], ["Pick the right question.", "Toʻgʻri savolni tanlang."], [
      c("a2fa-e2-q1", "What ___ you doing this weekend?", ["are", "do", "will"], ARR, ["**are** you doing.", "**are** you doing."], "Bu dam olish kunlari nima qilyapsan?"),
      c("a2fa-e2-q2", "___ your brother coming to the wedding?", ["Is", "Does", "Are"], BE, ["**Is** your brother coming…?", "**Is** your brother coming…?"], "Akang toʻyga keladimi?"),
      c("a2fa-e2-q3", "When ___ you leaving for your holiday?", ["are", "do", "is"], ARR, ["**are** you leaving.", "**are** you leaving."], "Taʼtilga qachon joʻnaysan?"),
      c("a2fa-e2-q4", "Are you seeing Malika tomorrow? – Yes, I ___ .", ["am", "do", "will"], BE, ["*Yes, I **am**.*", "*Yes, I **am**.*"], "Ertaga Malika bilan koʻrishasanmi? – Ha."),
      c("a2fa-e2-q5", "Where ___ they staying in Bukhara?", ["are", "do", "is"], BE, ["**are** they staying.", "**are** they staying."], "Ular Buxoroda qayerda turishadi?"),
    ]),
    exercise("a2fa-e3", 3, ["Which future?", "Qaysi kelasi zamon?"], ["Pick the best answer.", "Eng mos javobni tanlang."], [
      c("a2fa-e3-q1", "I've booked the tickets. We ___ the match on Saturday.", ["are watching", "will watch", "watch"], ARR, ["Tickets booked → arrangement → **are watching**.", "Chiptalar olingan → kelishuv → **are watching**."], "Chiptalarni oldim. Shanba kuni oʻyinni koʻramiz."),
      c("a2fa-e3-q2", "Look at those clouds! It ___ rain.", ["is going to", "is raining", "rains"], GOING, ["You can see it → **is going to**.", "Koʻrinib turibdi → **is going to**."], "Anavi bulutlarga qara! Yomgʻir yogʻadi."),
      c("a2fa-e3-q3", "I think robots ___ our jobs one day.", ["will do", "are doing", "do"], WILL, ["A prediction → **will do**.", "Bashorat → **will do**."], "Menimcha, bir kun robotlar bizning ishlarimizni bajaradi."),
      c("a2fa-e3-q4", "The film ___ at 7.30, so let's meet at 7.", ["starts", "is starting", "will starting"], ["A timetable → present simple.", "Jadval → present simple."], ["A timetable → **starts**.", "Jadval → **starts**."], "Film 7.30 da boshlanadi, shuning uchun 7 da uchrashaylik."),
      c("a2fa-e3-q5", "Oh, the door! – Don't get up. I ___ it.", ["'ll get", "'m getting", "get"], WILL, ["A decision now → **'ll get**.", "Hozirgi qaror → **'ll get**."], "Eshik! – Turma. Men ochaman."),
      c("a2fa-e3-q6", "This summer I ___ learn to swim. That's my plan.", ["'m going to", "'ll", "learn"], GOING, ["A plan → **'m going to**.", "Reja → **'m going to**."], "Bu yoz suzishni oʻrganmoqchiman. Bu mening rejam."),
    ]),
    exercise("a2fa-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2fa-e4-q1", "We are meet our friends at six.", 2, ["meeting"], ARR, ["*are* + *meeting*.", "*are* + *meeting*."], "Soat oltida doʻstlarimiz bilan uchrashamiz."),
      m("a2fa-e4-q2", "My parents is coming tomorrow.", 2, ["are"], BE, ["*My parents* → *are*.", "*My parents* → *are*."], "Ota-onam ertaga kelishadi."),
      m("a2fa-e4-q3", "What do you doing on Friday evening?", 1, ["are"], ARR, ["*What **are** you doing…?*", "*What **are** you doing…?*"], "Juma kuni kechqurun nima qilyapsan?"),
      rw("a2fa-e4-q4", "I'm having lunch with my uncle tomorrow.", true, TIME, ["Right!", "Toʻgʻri!"], "Ertaga amakim bilan tushlik qilaman."),
      rw("a2fa-e4-q5", "I think it's being sunny tomorrow.", false, WILL, ["A prediction: *I think it will be sunny tomorrow.*", "Bashorat: *I think it will be sunny tomorrow.*"], "Menimcha, ertaga quyoshli boʻladi."),
    ]),
    exercise("a2fa-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2fa-e5-q1", ["I'm", "the dentist", "seeing", "on Monday"], ["I'm seeing the dentist on Monday."], ARR, ["*I'm seeing the dentist on Monday.*", "*I'm seeing the dentist on Monday.*"], "Dushanba kuni tish shifokoriga boraman."),
      o("a2fa-e5-q2", ["are", "What", "doing", "you", "tonight", "?"], ["What are you doing tonight?"], ARR, ["*What are you doing tonight?*", "*What are you doing tonight?*"], "Bugun kechqurun nima qilyapsan?"),
    ]),
    exercise("a2fa-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2fa-e6-q1", "Bu dam olish kunlari nima qilyapsan?", ["What are you doing this weekend?", "What are you doing at the weekend?"], ARR, ["*What are you doing this weekend?*", "*What are you doing this weekend?*"], "What are you doing this weekend?"),
      tl("a2fa-e6-q2", "Shanba kuni buvimnikiga boraman.", ["I'm visiting my grandma on Saturday.", "I am visiting my grandma on Saturday.", "I'm visiting my grandmother on Saturday.", "On Saturday I'm visiting my grandma.", "I'm going to my grandma's on Saturday.", "I'm seeing my grandma on Saturday."], ARR, ["*I'm visiting my grandma on Saturday.*", "*I'm visiting my grandma on Saturday.*"], "I'm visiting my grandma on Saturday."),
      tl("a2fa-e6-q3", "Biz kelasi hafta Toshkentga uchamiz.", ["We're flying to Tashkent next week.", "We are flying to Tashkent next week.", "Next week we're flying to Tashkent.", "Next week we are flying to Tashkent."], ARR, ["*We're flying to Tashkent next week.*", "*We're flying to Tashkent next week.*"], "We're flying to Tashkent next week."),
      tl("a2fa-e6-q4", "U ertaga kelmaydi.", ["She isn't coming tomorrow.", "He isn't coming tomorrow.", "She is not coming tomorrow.", "He is not coming tomorrow.", "She's not coming tomorrow.", "He's not coming tomorrow."], BE, ["*She isn't coming tomorrow.*", "*She isn't coming tomorrow.*"], "She isn't coming tomorrow."),
      tl("a2fa-e6-q5", "Mehmonlar soat yettida keladi.", ["The guests are arriving at seven.", "The guests are coming at seven.", "Our guests are arriving at seven.", "Our guests are coming at seven.", "The guests are arriving at seven o'clock."], ARR, ["*The guests are arriving at seven.*", "*The guests are arriving at seven.*"], "The guests are arriving at seven."),
      tl("a2fa-e6-q6", "Ertaga Aziz bilan uchrashasanmi?", ["Are you meeting Aziz tomorrow?", "Are you seeing Aziz tomorrow?"], ARR, ["*Are you meeting Aziz tomorrow?*", "*Are you meeting Aziz tomorrow?*"], "Are you meeting Aziz tomorrow?"),
      tl("a2fa-e6-q7", "Poyezd soat 8 da joʻnaydi.", ["The train leaves at 8.", "The train leaves at eight.", "The train leaves at 8 o'clock.", "The train leaves at eight o'clock."], ["A timetable → present simple.", "Jadval → present simple."], ["*The train leaves at eight.*", "*The train leaves at eight.*"], "The train leaves at eight."),
      tl("a2fa-e6-q8", "Bugun kechqurun film koʻryapmiz (chiptalar bor).", ["We're watching a film tonight.", "We are watching a film tonight.", "We're watching a movie tonight.", "We are watching a movie tonight.", "We're seeing a film tonight."], ARR, ["*We're watching a film tonight.*", "*We're watching a film tonight.*"], "We're watching a film tonight."),
      tl("a2fa-e6-q9", "Ular qachon ketishadi?", ["When are they leaving?"], ARR, ["*When are they leaving?*", "*When are they leaving?*"], "When are they leaving?"),
      tl("a2fa-e6-q10", "Opam iyulda turmushga chiqadi.", ["My sister is getting married in July.", "My sister's getting married in July.", "In July my sister is getting married."], ARR, ["*My sister is getting married in July.*", "*My sister is getting married in July.*"], "My sister is getting married in July."),
    ]),
  ],
};
