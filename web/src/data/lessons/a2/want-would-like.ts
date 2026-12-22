import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 10 · want to / would like to (+ verb), would like + noun, like + -ing vs would like to; will vs going to review (unit 7). */

const WANT: Pair = ["want to + verb: *I want to be a pilot.*", "want to + feʼl: *I want to be a pilot.*"];
const WOULD: Pair = ["would like to + verb (polite): *I'd like to be a doctor.*", "would like to + feʼl (xushmuomala): *I'd like to be a doctor.*"];
const LIKE: Pair = ["*like + -ing* = you enjoy it generally; *would like to* = you want it (now or in the future).", "*like + -ing* = umuman yoqadi; *would like to* = xohlaysiz (hozir yoki kelajakda)."];
const WANTS: Pair = ["he / she / it → *wants to*; *would* never changes.", "he / she / it → *wants to*; *would* oʻzgarmaydi."];
const GOING: Pair = ["A plan made before → *going to*; a decision now or a prediction → *will*.", "Oldindan reja → *going to*; hozirgi qaror yoki bashorat → *will*."];

export const lesson: Lesson = {
  id: "a2-want-would-like",
  n: 10,
  title: ["want to and would like to", "want to va would like to"],
  summary: [
    "How to talk about your dream job and wishes: *I want to be a pilot. I'd like to work abroad. I'm going to study medicine.*",
    "Orzudagi kasb va istaklar haqida gapirishni oʻrganasiz: *I want to be a pilot. I'd like to work abroad. I'm going to study medicine.*",
  ],
  glossary: { wish: "istak", "dream job": "orzudagi kasb", polite: "xushmuomala" },
  sections: [
    sec("what",
      p("**want to** and **would like to** + verb talk about wishes. **would like** is more polite. The short form is **'d like**: *I'd like to…*",
        "**want to** va **would like to** + feʼl istaklar haqida gapiradi. **would like** xushmuomalaroq. Qisqa shakli **'d like**: *I'd like to…*"),
      ex("When I grow up, I **want to be** a pilot.", "Katta boʻlsam, uchuvchi boʻlmoqchiman.", ["*want to* + verb.", "*want to* + feʼl."]),
      ex("I**'d like to work** with animals.", "Hayvonlar bilan ishlashni xohlardim.", ["*'d like to* + verb (polite).", "*'d like to* + feʼl (xushmuomala)."])),
    sec("built",
      formula(["want to and would like to", "want to va would like to"], [
        { form: "+", formula: "want(s) to / would ('d) like to + verb", example: "She **wants to be** a vet. She**'d like to help** animals.", uz: "U veterinar boʻlmoqchi. U hayvonlarga yordam berishni xohlaydi." },
        { form: "-", formula: "don't / doesn't want to · wouldn't like to + verb", example: "I **don't want to work** in an office.", uz: "Men ofisda ishlashni xohlamayman." },
        { form: "?", formula: "Do you want to …? · Would you like to …?", example: "**Would you like to** come with us? – Yes, I'd love to!", uz: "Biz bilan borishni xohlaysanmi? – Ha, juda xohlayman!" }])),
    sec("forms",
      table(["would like + noun or + to + verb", "would like + ot yoki + to + feʼl"], ["Pattern", "Example"], [["would like + noun", "I'd like **a glass of water**, please."], ["would like to + verb", "I'd like **to be** an engineer."], ["Would you like + noun?", "Would you like **some tea**?"], ["Would you like to + verb?", "Would you like **to play** football?"]])),
    sec("more",
      p("**like + -ing** and **would like to** are different. *I **like swimming*** = I enjoy it (always). *I**'d like to swim** now* = I want to swim (now / one day).",
        "**like + -ing** va **would like to** farq qiladi. *I **like swimming*** = suzish menga yoqadi (doim). *I**'d like to swim** now* = hozir suzishni xohlayman."),
      p("Talking about the future: a plan you have made → **going to** (*I'm going to study medicine*); a wish → **want to / would like to**; a prediction → **will** (*I think I'll be a good doctor*).", "Kelajak haqida: tuzilgan reja → **going to**; istak → **want to / would like to**; bashorat → **will**.")),
    sec("exceptions",
      warn("*want* needs *to* before a verb: *I want **to** go*, not *I want go*. And *want* takes *-s* with *he / she*: *She **wants** to…*", "*want* feʼldan oldin *to* talab qiladi: *I want **to** go*, *I want go* emas. *he / she* bilan *-s*: *She **wants** to…*"),
      p("Polite answer to *Would you like to…?*: *Yes, I'd love to!* / *Sorry, I can't.*", "*Would you like to…?* ga xushmuomala javob: *Yes, I'd love to!* / *Sorry, I can't.*")),
    sec("use",
      table(["Dream jobs", "Orzudagi kasblar"], ["I'd like to be…", "because…"], [["a pilot", "I want to fly around the world."], ["a vet", "I love animals."], ["a programmer", "I'd like to make apps."], ["a teacher", "I want to help children."]])),
    sec("signals",
      words(["when I grow up", "katta boʻlganimda"], ["in the future", "kelajakda"], ["one day", "bir kun"], ["I'd love to", "juda xohlardim"], ["dream job", "orzudagi kasb"], ["because", "chunki"])),
    sec("uzbek",
      diff(["Uzbek: *-moqchiman*, *-ni xohlayman*: *uchuvchi boʻlmoqchiman*.", "English: *want to / would like to* + verb: *I want to be a pilot.*", "Uzbek has no *to*; English needs it: *I want **to** be*."],
        ["Oʻzbekcha: *-moqchiman*, *-ni xohlayman*: *uchuvchi boʻlmoqchiman*.", "Inglizcha: *want to / would like to* + feʼl: *I want to be a pilot.*", "Oʻzbekchada *to* yoʻq; inglizchada kerak: *I want **to** be*."])),
    sec("mistakes",
      mistake("I want be a doctor.", "I want **to be** a doctor.", WANT),
      mistake("She want to be a singer.", "She **wants** to be a singer.", WANTS),
      mistake("Would you like play chess?", "Would you like **to play** chess?", WOULD)),
    sec("summary",
      rule("want to / would ('d) like to + verb = wishes. would like + noun. like + -ing = enjoy. Plan → going to; prediction → will.",
        "want to / would ('d) like to + feʼl = istaklar. would like + ot. like + -ing = yoqtirmoq. Reja → going to; bashorat → will.")),
  ],
  exercises: [
    exercise("a2wd-e1", 1, ["want to", "want to"], ["Write the right form of want to.", "want to ning toʻgʻri shaklini yozing."], [
      t("a2wd-e1-q1", "I ___ be a footballer. (want)", ["want to"], WANT, ["**want to**.", "**want to**."], "Men futbolchi boʻlmoqchiman."),
      t("a2wd-e1-q2", "My sister ___ study in Tashkent. (want)", ["wants to"], WANTS, ["*My sister* (she) → **wants to**.", "*My sister* (she) → **wants to**."], "Opam Toshkentda oʻqimoqchi."),
      t("a2wd-e1-q3", "We ___ go home yet. (not / want)", ["don't want to", "do not want to"], WANT, ["**don't want to**.", "**don't want to**."], "Biz hali uyga ketishni xohlamaymiz."),
      t("a2wd-e1-q4", "He ___ work in an office. (not / want)", ["doesn't want to", "does not want to"], WANTS, ["**doesn't want to**.", "**doesn't want to**."], "U ofisda ishlashni xohlamaydi."),
      t("a2wd-e1-q5", "What ___ you want to be? (do)", ["do"], WANT, ["*What **do** you want to be?*", "*What **do** you want to be?*"], "Kim boʻlishni xohlaysan?"),
    ]),
    exercise("a2wd-e2", 2, ["would like", "would like"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2wd-e2-q1", "I'd like ___ a vet.", ["to be", "be", "being"], WOULD, ["*'d like* + **to be**.", "*'d like* + **to be**."], "Veterinar boʻlishni xohlardim."),
      c("a2wd-e2-q2", "___ you like to come to my party?", ["Would", "Do", "Are"], WOULD, ["**Would** you like…?", "**Would** you like…?"], "Bazmimga kelishni xohlaysanmi?"),
      c("a2wd-e2-q3", "Would you like some juice? – Yes, ___ .", ["please", "I like", "I would like to"], WOULD, ["*Yes, **please**.*", "*Yes, **please**.*"], "Sharbat ichasanmi? – Ha, iltimos."),
      c("a2wd-e2-q4", "Would you like to play tennis? – Yes, I'd ___ to!", ["love", "loving", "loves"], WOULD, ["*Yes, I'd **love** to!*", "*Yes, I'd **love** to!*"], "Tennis oʻynashni xohlaysanmi? – Ha, juda xohlayman!"),
      c("a2wd-e2-q5", "She ___ like to visit London one day.", ["would", "wants", "does"], WOULD, ["**would** like to.", "**would** like to."], "U bir kun Londonga borishni xohlaydi."),
      c("a2wd-e2-q6", "I'd like ___ glass of water, please.", ["a", "to", "an"], WOULD, ["*would like* + noun → **a** glass.", "*would like* + ot → **a** glass."], "Bir stakan suv bering, iltimos."),
    ]),
    exercise("a2wd-e3", 3, ["like -ing or would like to?", "like -ing yoki would like to?"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2wd-e3-q1", "I ___ reading. I read every evening.", ["like", "'d like", "would like to"], LIKE, ["Enjoy always → **like** reading.", "Doim yoqadi → **like** reading."], "Men kitob oʻqishni yoqtiraman. Har kechqurun oʻqiyman."),
      c("a2wd-e3-q2", "I ___ to go to the cinema tonight.", ["'d like", "like going", "liking"], LIKE, ["A wish now → **'d like** to.", "Hozirgi istak → **'d like** to."], "Bu kecha kinoga borishni xohlardim."),
      c("a2wd-e3-q3", "My dad likes ___ in the garden.", ["working", "to working", "work"], LIKE, ["*likes* + **working**.", "*likes* + **working**."], "Dadam bogʻda ishlashni yoqtiradi."),
      c("a2wd-e3-q4", "One day I'd like ___ around the world.", ["to travel", "travelling", "travel"], WOULD, ["*'d like* + **to travel**.", "*'d like* + **to travel**."], "Bir kun dunyo boʻylab sayohat qilishni xohlardim."),
    ]),
    exercise("a2wd-e4", 4, ["Plan, wish or prediction?", "Reja, istak yoki bashorat?"], ["Pick the best answer.", "Eng mos javobni tanlang."], [
      c("a2wd-e4-q1", "I've got the form. I ___ study medicine next year.", ["'m going to", "'ll", "'d like"], GOING, ["A plan → **'m going to**.", "Reja → **'m going to**."], "Hujjatlarim tayyor. Kelasi yil tibbiyotni oʻqimoqchiman."),
      c("a2wd-e4-q2", "I think you ___ be a great teacher.", ["'ll", "'re going", "'d like"], GOING, ["A prediction → **'ll**.", "Bashorat → **'ll**."], "Menimcha, sen ajoyib oʻqituvchi boʻlasan."),
      c("a2wd-e4-q3", "I don't know my plans, but I ___ to work abroad one day.", ["'d like", "'ll", "'m going"], WOULD, ["A wish → **'d like** to.", "Istak → **'d like** to."], "Rejalarimni bilmayman, lekin bir kun chet elda ishlashni xohlardim."),
    ]),
    exercise("a2wd-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2wd-e5-q1", "My brother want to be a pilot.", 2, ["wants"], WANTS, ["*He* → *wants*.", "*He* → *wants*."], "Akam uchuvchi boʻlmoqchi."),
      m("a2wd-e5-q2", "I'd like to working with children.", 3, ["work"], WOULD, ["*to* + *work*.", "*to* + *work*."], "Bolalar bilan ishlashni xohlardim."),
      m("a2wd-e5-q3", "Do you like to come with us tonight?", 0, ["Would"], WOULD, ["An invitation → *Would you like to…?*", "Taklif → *Would you like to…?*"], "Bu kecha biz bilan borishni xohlaysanmi?"),
      rw("a2wd-e5-q4", "I want be an engineer.", false, WANT, ["*I want **to** be an engineer.*", "*I want **to** be an engineer.*"], "Men muhandis boʻlmoqchiman."),
      rw("a2wd-e5-q5", "She'd like to become a famous singer.", true, WOULD, ["Right!", "Toʻgʻri!"], "U mashhur xonanda boʻlishni xohlaydi."),
      rw("a2wd-e5-q6", "When I was a child, I wanted to be a princess.", true, WANT, ["Past: *wanted to*. Right!", "Oʻtgan zamon: *wanted to*. Toʻgʻri!"], "Bolaligimda malika boʻlishni xohlardim."),
    ]),
    exercise("a2wd-e6", 6, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2wd-e6-q1", ["to be", "I", "a doctor", "want"], ["I want to be a doctor."], WANT, ["*I want to be a doctor.*", "*I want to be a doctor.*"], "Men shifokor boʻlmoqchiman."),
      o("a2wd-e6-q2", ["you", "Would", "to dance", "like", "?"], ["Would you like to dance?"], WOULD, ["*Would you like to dance?*", "*Would you like to dance?*"], "Raqsga tushishni xohlaysizmi?"),
      o("a2wd-e6-q3", ["want to", "What", "be", "you", "do", "?"], ["What do you want to be?"], WANT, ["*What do you want to be?*", "*What do you want to be?*"], "Kim boʻlishni xohlaysan?"),
    ]),
    exercise("a2wd-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2wd-e7-q1", "Katta boʻlsam, uchuvchi boʻlmoqchiman.", ["When I grow up, I want to be a pilot.", "When I grow up I want to be a pilot.", "I want to be a pilot when I grow up.", "When I grow up, I'd like to be a pilot.", "When I grow up I would like to be a pilot."], WANT, ["*When I grow up, I want to be a pilot.*", "*When I grow up, I want to be a pilot.*"], "When I grow up, I want to be a pilot."),
      tl("a2wd-e7-q2", "Choy ichasizmi?", ["Would you like some tea?", "Would you like tea?", "Would you like a cup of tea?", "Do you want some tea?", "Do you want tea?"], WOULD, ["*Would you like some tea?*", "*Would you like some tea?*"], "Would you like some tea?"),
      tl("a2wd-e7-q3", "U ofisda ishlashni xohlamaydi.", ["She doesn't want to work in an office.", "He doesn't want to work in an office.", "She does not want to work in an office.", "He does not want to work in an office."], WANTS, ["*She doesn't want to work in an office.*", "*She doesn't want to work in an office.*"], "She doesn't want to work in an office."),
      tl("a2wd-e7-q4", "Bir kun chet elda yashashni xohlardim.", ["I'd like to live abroad one day.", "I would like to live abroad one day.", "One day I'd like to live abroad.", "One day I would like to live abroad."], WOULD, ["*I'd like to live abroad one day.*", "*I'd like to live abroad one day.*"], "I'd like to live abroad one day."),
      tl("a2wd-e7-q5", "Ha, juda xohlayman!", ["Yes, I'd love to!", "Yes, I would love to!", "Yes, I'd love to."], WOULD, ["*Yes, I'd love to!*", "*Yes, I'd love to!*"], "Yes, I'd love to!"),
      tl("a2wd-e7-q6", "Men suzishni yoqtiraman.", ["I like swimming.", "I like to swim.", "I love swimming."], LIKE, ["*I like swimming.*", "*I like swimming.*"], "I like swimming."),
      tl("a2wd-e7-q7", "Nima boʻlmoqchisan?", ["What do you want to be?", "What would you like to be?"], WANT, ["*What do you want to be?*", "*What do you want to be?*"], "What do you want to be?"),
      tl("a2wd-e7-q8", "Kelasi yil gitara chalishni oʻrganmoqchiman (reja).", ["I'm going to learn the guitar next year.", "I am going to learn the guitar next year.", "I'm going to learn to play the guitar next year.", "Next year I'm going to learn the guitar.", "I'm going to learn guitar next year."], GOING, ["A plan: *I'm going to learn the guitar next year.*", "Reja: *I'm going to learn the guitar next year.*"], "I'm going to learn the guitar next year."),
    ]),
  ],
};
