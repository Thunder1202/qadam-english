import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 10 · Inverted conditionals: Should you … / Were we to … / Had I known … / But for … / Otherwise / Provided that / Supposing. */

const SHOULD: Pair = ["*Should* + subject + base verb = *If* … (first conditional, formal): ***Should** you need help, call me.*", "*Should* + ega + feʼl = *If* … (rasmiy): *Should you need help, call me.*"];
const WERE: Pair = ["*Were* + subject + *to* + verb = *If* … (second conditional, formal): ***Were** we **to** ban it, …*", "*Were* + ega + *to* + feʼl = *If* … (ikkinchi shart, rasmiy)."];
const HAD: Pair = ["*Had* + subject + past participle = *If* … had … (third conditional): ***Had** I **known**, I would have helped.*", "*Had* + ega + III shakl = *If* … had … (uchinchi shart)."];
const NONEG: Pair = ["Negative: *Had I **not** known…*, *Were it **not** for…* – never *Hadn't I known*.", "Inkor: *Had I not known…*, *Were it not for…* – *Hadn't I known* emas."];
const BUTFOR: Pair = ["*But for* + noun = *If it weren't / hadn't been for* …: ***But for** her help, I would have failed.*", "*But for* + ot = *… boʻlmaganida*: *But for her help, I would have failed.*"];
const LINK: Pair = ["*Provided (that) / As long as* = only if. *Supposing* = imagine if. *Otherwise* = if not.", "*Provided (that) / As long as* = faqat … boʻlsa. *Supposing* = faraz qilaylik. *Otherwise* = aks holda."];

export const lesson: Lesson = {
  id: "c1-inverted-conditionals",
  n: 10,
  title: ["Inverted conditionals", "Inversiyali shart gaplar"],
  summary: [
    "Drop *if* and invert for a formal tone: ***Should** you have questions, … · **Were** scientists **to** edit embryos, … · **Had** we **known** the risks, … · **But for** this discovery, …*",
    "Rasmiy uslub uchun *if* ni tushirib, tartibni almashtiring: *Should you have questions… · Were scientists to… · Had we known… · But for…*",
  ],
  glossary: { genome: "genom", embryo: "embrion, homila", "gene editing": "genlarni tahrirlash", ethics: "axloq", "unintended consequences": "kutilmagan oqibatlar" },
  sections: [
    sec("what",
      p("In formal writing, *if* can disappear and the auxiliary moves to the front: **Should** (first conditional), **Were … to** (second) and **Had** (third). The meaning stays the same; the tone becomes more formal and academic.",
        "Rasmiy yozuvda *if* tushib qolishi va yordamchi feʼl oldinga chiqishi mumkin: **Should** (birinchi shart), **Were … to** (ikkinchi), **Had** (uchinchi). Maʼno oʻzgarmaydi, uslub rasmiyroq boʻladi."),
      ex("**Had** scientists **ignored** bacteria, CRISPR would never have been discovered.", "Agar olimlar bakteriyalarga eʼtibor bermaganida, CRISPR hech qachon kashf qilinmas edi.", ["= *If scientists had ignored…*", "= *If scientists had ignored…*"])),
    sec("built",
      formula(["Three inversions", "Uchta inversiya"], [
        { form: "+", formula: "Should + subject + base verb, …will / imperative", example: "**Should** you **need** more information, please contact us.", uz: "Qoʻshimcha maʼlumot kerak boʻlsa, biz bilan bogʻlaning." },
        { form: "+", formula: "Were + subject + to + verb / Were + subject + …, …would", example: "**Were** the government **to** ban gene editing, research would move abroad.", uz: "Agar hukumat genlarni tahrirlashni taqiqlasa, tadqiqotlar chet elga koʻchardi." },
        { form: "+", formula: "Had + subject + past participle, …would have + pp", example: "**Had** I **known** about the risks, I would have refused.", uz: "Xavflar haqida bilganimda, rad etgan boʻlardim." }])),
    sec("forms",
      table(["Normal and inverted", "Oddiy va inversiyali"], ["Normal", "Inverted"], [
        ["If you need help, …", "Should you need help, …"],
        ["If we banned it, …", "Were we to ban it, …"],
        ["If I were you, …", "Were I you, … (very formal)"],
        ["If I had known, …", "Had I known, …"],
        ["If it hadn't been for her, …", "Had it not been for her, … / But for her, …"],
        ["If it weren't for the internet, …", "Were it not for the internet, …"]])),
    sec("more",
      p("Other formal ways to say *if*: **provided (that)** and **as long as** (= only if), **supposing** (= imagine if), **otherwise** (= if not), **but for** + noun.",
        "*if* ning boshqa rasmiy shakllari: **provided (that)** va **as long as** (= faqat … boʻlsa), **supposing** (= faraz qilaylik), **otherwise** (= aks holda), **but for** + ot."),
      ex("Gene editing could cure diseases, **provided that** it is strictly controlled.", "Qatʼiy nazorat qilinsa, genlarni tahrirlash kasalliklarni davolashi mumkin.", ["*provided that* = only if.", "*provided that* = faqat … boʻlsa."])),
    sec("exceptions",
      warn("Negatives are not contracted: ***Had I not** seen it…*, never *Hadn't I seen it…*", "Inkor qisqartirilmaydi: *Had I not seen it…*, *Hadn't I seen it…* emas."),
      tip("Only *should, were, had* invert like this. You can't say *Did I know…* for *If I knew…*.", "Faqat *should, were, had* shunday almashadi. *If I knew* oʻrniga *Did I know* deyilmaydi.")),
    sec("use",
      table(["Science and ethics", "Fan va axloq"], ["Use", "Sentence"], [
        ["a warning", "Were we to edit human embryos, the changes would pass to future generations."],
        ["a regret", "Had the risks been studied earlier, the accident could have been avoided."],
        ["formal advice", "Should any side effects occur, stop the treatment immediately."],
        ["credit", "But for basic research on bacteria, CRISPR would not exist."]])),
    sec("signals",
      words(["Should you …", "agar … boʻlsa"], ["Were we to …", "agar … qilsak"], ["Had I known …", "bilganimda edi"], ["But for …", "… boʻlmaganida"], ["provided that", "… sharti bilan"], ["otherwise", "aks holda"])),
    sec("uzbek",
      diff(["Uzbek shows the condition with *-sa*: *bilganimda*, *kerak boʻlsa*.", "English formal style can drop *if* and put *Should / Were / Had* first.", "*But for* = *… boʻlmaganida*."],
        ["Oʻzbekchada shart *-sa* bilan: *bilganimda*, *kerak boʻlsa*.", "Inglizcha rasmiy uslubda *if* tushib, *Should / Were / Had* oldinga chiqadi.", "*But for* = *… boʻlmaganida*."])),
    sec("mistakes",
      mistake("Hadn't I seen the email, I would have missed the deadline.", "Had I **not** seen the email, I would have missed the deadline.", NONEG),
      mistake("Should you will need help, call me.", "Should you **need** help, call me.", SHOULD),
      mistake("Were we ban it, research would move abroad.", "Were we **to** ban it, research would move abroad.", WERE)),
    sec("summary",
      rule("Should + subject + verb (1st). Were + subject + to + verb (2nd). Had + subject + pp (3rd). Negative: Had I not… But for + noun. provided that, supposing, otherwise.",
        "Should + ega + feʼl (1). Were + ega + to + feʼl (2). Had + ega + III shakl (3). Inkor: Had I not… But for + ot. provided that, supposing, otherwise.")),
  ],
  exercises: [
    exercise("c1ic-e1", 1, ["Complete the inversion", "Inversiyani toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1ic-e1-q1", "___ you need any help, please call me. (= If you need)", ["Should"], SHOULD, ["**Should**.", "**Should**."], "Yordam kerak boʻlsa, iltimos, qoʻngʻiroq qiling."),
      t("c1ic-e1-q2", "___ I known about the problem, I would have helped. (= If I had known)", ["Had"], HAD, ["**Had**.", "**Had**."], "Muammo haqida bilganimda, yordam bergan boʻlardim."),
      t("c1ic-e1-q3", "Were the government ___ ban gene editing, research would move abroad.", ["to"], WERE, ["*Were … **to** ban*.", "*Were … to ban*."], "Hukumat genlarni tahrirlashni taqiqlasa, tadqiqotlar chet elga koʻchardi."),
      t("c1ic-e1-q4", "Had it ___ been for her help, I would have failed.", ["not"], NONEG, ["*Had it **not** been*.", "*Had it not been*."], "Uning yordami boʻlmaganida, men muvaffaqiyatsizlikka uchragan boʻlardim."),
      t("c1ic-e1-q5", "But ___ basic research on bacteria, CRISPR would not exist.", ["for"], BUTFOR, ["*But **for***.", "*But for*."], "Bakteriyalar boʻyicha asosiy tadqiqotlar boʻlmaganida, CRISPR boʻlmas edi."),
      t("c1ic-e1-q6", "___ it not for the internet, we couldn't study online. (= If it weren't)", ["Were"], WERE, ["**Were** it not for…", "**Were** it not for…"], "Internet boʻlmaganida, onlayn oʻqiy olmas edik."),
      t("c1ic-e1-q7", "Hurry up, ___ we'll miss the train. (= if not)", ["otherwise", "or"], LINK, ["**otherwise**.", "**otherwise**."], "Shoshiling, aks holda poyezdga kechikamiz."),
      t("c1ic-e1-q8", "You can borrow my laptop, ___ that you return it tomorrow.", ["provided", "providing"], LINK, ["**provided** that.", "**provided** that."], "Ertaga qaytarish sharti bilan noutbukimni olishingiz mumkin."),
    ]),
    exercise("c1ic-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1ic-e2-q1", "___ any side effects occur, stop the treatment.", ["Should", "Had", "Were"], SHOULD, ["Possible future → **Should**.", "Ehtimoliy kelajak → **Should**."], "Biror nojoʻya taʼsir boʻlsa, davolashni toʻxtating."),
      c("c1ic-e2-q2", "___ we to edit human embryos, the changes would pass to our children.", ["Were", "Should", "Had"], WERE, ["*Were … to*.", "*Were … to*."], "Agar inson embrionlarini tahrirlasak, oʻzgarishlar farzandlarimizga oʻtardi."),
      c("c1ic-e2-q3", "___ I studied harder, I would have passed the exam.", ["Had", "Should", "Were"], HAD, ["Past regret → **Had**.", "Oʻtgan afsus → **Had**."], "Qattiqroq oʻqiganimda, imtihondan oʻtgan boʻlardim."),
      c("c1ic-e2-q4", "Had the doctors ___ acted quickly, he would have died.", ["not", "no", "don't"], NONEG, ["*Had … **not** acted*.", "*Had … not acted*."], "Shifokorlar tez harakat qilmaganida, u vafot etgan boʻlardi."),
      c("c1ic-e2-q5", "___ the rain, we would have won the match.", ["But for", "Unless", "Provided"], BUTFOR, ["*But for* + noun.", "*But for* + ot."], "Yomgʻir boʻlmaganida, oʻyinda gʻalaba qozongan boʻlardik."),
      c("c1ic-e2-q6", "___ you won the lottery – what would you do first?", ["Supposing", "Otherwise", "But for"], LINK, ["**Supposing** = imagine if.", "**Supposing** = faraz qilaylik."], "Faraz qilaylik, lotereya yutdingiz – birinchi navbatda nima qilardingiz?"),
      c("c1ic-e2-q7", "Should you ___ the manager, give her this letter.", ["see", "saw", "will see"], SHOULD, ["*Should* + base verb.", "*Should* + oddiy feʼl."], "Menejerni koʻrsangiz, unga bu xatni bering."),
      c("c1ic-e2-q8", "The treatment is safe ___ it is used correctly.", ["as long as", "otherwise", "but for"], LINK, ["**as long as** = only if.", "**as long as** = faqat … boʻlsa."], "Toʻgʻri ishlatilsa, davolash xavfsiz."),
    ]),
    exercise("c1ic-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1ic-e3-q1", "Should you needs help, call me.", 2, ["need"], SHOULD, ["*Should you **need***.", "*Should you need*."], "Yordam kerak boʻlsa, menga qoʻngʻiroq qiling."),
      m("c1ic-e3-q2", "Had I know the answer, I would have told you.", 2, ["known"], HAD, ["*Had I **known***.", "*Had I known*."], "Javobni bilganimda, sizga aytgan boʻlardim."),
      m("c1ic-e3-q3", "Were we to banned it, research would move abroad.", 3, ["ban"], WERE, ["*Were we to **ban***.", "*Were we to ban*."], "Uni taqiqlasak, tadqiqotlar chet elga koʻchardi."),
      m("c1ic-e3-q4", "But for his advice, I will have made a terrible mistake.", 5, ["would"], BUTFOR, ["*… I **would** have made …*", "*… I would have made …*"], "Uning maslahati boʻlmaganida, dahshatli xato qilgan boʻlardim."),
      m("c1ic-e3-q5", "Had she not missed the bus, she will have arrived on time.", 7, ["would"], HAD, ["*… she **would** have arrived*.", "*… she would have arrived*."], "Avtobusni oʻtkazib yubormaganida, u oʻz vaqtida kelgan boʻlardi."),
      m("c1ic-e3-q6", "Were it no for the internet, we couldn't study online.", 2, ["not"], WERE, ["*Were it **not** for*.", "*Were it not for*."], "Internet boʻlmaganida, onlayn oʻqiy olmas edik."),
      rw("c1ic-e3-q7", "Hadn't I seen the email, I would have missed the deadline.", false, NONEG, ["*Had I not seen the email, …*", "*Had I not seen the email, …*"], "Xatni koʻrmaganimda, muddatni oʻtkazib yuborgan boʻlardim."),
      rw("c1ic-e3-q8", "Had the risks been studied earlier, the accident could have been avoided.", true, HAD, ["Right!", "Toʻgʻri!"], "Xavflar oldinroq oʻrganilganida, baxtsiz hodisaning oldini olish mumkin edi."),
    ]),
    exercise("c1ic-e4", 4, ["Rewrite without if", "*if* siz qayta yozing"], ["Start with the word given.", "Berilgan soʻz bilan boshlang."], [
      f("c1ic-e4-q1", "If you have any questions, please ask. (Should …)", ["Should you have any questions, please ask."], SHOULD, ["*Should you have any questions, please ask.*", "*Should you have any questions, please ask.*"], "Savollaringiz boʻlsa, iltimos, soʻrang."),
      f("c1ic-e4-q2", "If I had known, I would have come. (Had …)", ["Had I known, I would have come."], HAD, ["*Had I known, I would have come.*", "*Had I known, I would have come.*"], "Bilganimda, kelgan boʻlardim."),
      f("c1ic-e4-q3", "If scientists banned this research, many patients would suffer. (Were …)", ["Were scientists to ban this research, many patients would suffer."], WERE, ["*Were scientists to ban this research, many patients would suffer.*", "*Were scientists to ban this research, many patients would suffer.*"], "Olimlar bu tadqiqotni taqiqlasa, koʻp bemorlar azob chekardi."),
      f("c1ic-e4-q4", "If it hadn't been for my teacher, I wouldn't have passed. (But for …)", ["But for my teacher, I wouldn't have passed.", "But for my teacher, I would not have passed."], BUTFOR, ["*But for my teacher, I wouldn't have passed.*", "*But for my teacher, I wouldn't have passed.*"], "Ustozim boʻlmaganida, imtihondan oʻtmagan boʻlardim."),
      o("c1ic-e4-q5", ["Had", "not", "she", "warned us,", "we would have got lost"], ["Had she not warned us, we would have got lost."], NONEG, ["*Had she not warned us, we would have got lost.*", "*Had she not warned us, we would have got lost.*"], "U bizni ogohlantirmaganida, adashib qolgan boʻlardik."),
      o("c1ic-e4-q6", ["Were", "to", "the price", "rise,", "fewer people would buy it"], ["Were the price to rise, fewer people would buy it."], WERE, ["*Were the price to rise, fewer people would buy it.*", "*Were the price to rise, fewer people would buy it.*"], "Narx oshsa, uni kamroq odam sotib olardi."),
    ]),
    exercise("c1ic-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English, without if.", "Gapni *if* siz inglizcha yozing."], [
      tl("c1ic-e5-q1", "Yordam kerak boʻlsa, menga qoʻngʻiroq qiling. (Should …)", ["Should you need help, call me.", "Should you need any help, call me.", "Should you need help, please call me.", "Should you need any help, please call me."], SHOULD, ["*Should you need help, call me.*", "*Should you need help, call me.*"], "Should you need help, call me."),
      tl("c1ic-e5-q2", "Bilganimda, yordam bergan boʻlardim. (Had …)", ["Had I known, I would have helped.", "Had I known, I'd have helped."], HAD, ["*Had I known, I would have helped.*", "*Had I known, I would have helped.*"], "Had I known, I would have helped."),
      tl("c1ic-e5-q3", "Uning yordami boʻlmaganida, men muvaffaqiyatsizlikka uchragan boʻlardim. (But for …)", ["But for her help, I would have failed.", "But for his help, I would have failed.", "But for her help, I'd have failed.", "But for his help, I'd have failed."], BUTFOR, ["*But for her help, I would have failed.*", "*But for her help, I would have failed.*"], "But for her help, I would have failed."),
      tl("c1ic-e5-q4", "Internet boʻlmaganida, onlayn oʻqiy olmas edik. (Were …)", ["Were it not for the internet, we couldn't study online.", "Were it not for the internet, we could not study online.", "Were it not for the Internet, we couldn't study online."], WERE, ["*Were it not for the internet, we couldn't study online.*", "*Were it not for the internet, we couldn't study online.*"], "Were it not for the internet, we couldn't study online."),
      tl("c1ic-e5-q5", "Agar hukumat buni taqiqlasa, tadqiqotlar chet elga koʻchardi. (Were …)", ["Were the government to ban it, research would move abroad.", "Were the government to ban this, research would move abroad.", "Were the government to ban it, the research would move abroad."], WERE, ["*Were the government to ban it, research would move abroad.*", "*Were the government to ban it, research would move abroad.*"], "Were the government to ban it, research would move abroad."),
      tl("c1ic-e5-q6", "Shifokorlar tez harakat qilmaganida, u vafot etgan boʻlardi. (Had …)", ["Had the doctors not acted quickly, he would have died.", "Had doctors not acted quickly, he would have died.", "Had the doctors not acted fast, he would have died."], NONEG, ["*Had the doctors not acted quickly, he would have died.*", "*Had the doctors not acted quickly, he would have died.*"], "Had the doctors not acted quickly, he would have died."),
      tl("c1ic-e5-q7", "Qatʼiy nazorat qilinsa, bu texnologiya xavfsiz. (provided that)", ["This technology is safe provided that it is strictly controlled.", "This technology is safe, provided that it is strictly controlled.", "The technology is safe provided that it is strictly controlled.", "This technology is safe provided it is strictly controlled."], LINK, ["*This technology is safe provided that it is strictly controlled.*", "*This technology is safe provided that it is strictly controlled.*"], "This technology is safe provided that it is strictly controlled."),
      tl("c1ic-e5-q8", "Shoshiling, aks holda kechikamiz.", ["Hurry up, otherwise we'll be late.", "Hurry up, otherwise we will be late.", "Hurry, otherwise we'll be late.", "Hurry up or we'll be late."], LINK, ["*Hurry up, otherwise we'll be late.*", "*Hurry up, otherwise we'll be late.*"], "Hurry up, otherwise we'll be late."),
      tl("c1ic-e5-q9", "Biror nojoʻya taʼsir boʻlsa, davolashni toʻxtating. (Should …)", ["Should any side effects occur, stop the treatment.", "Should side effects occur, stop the treatment.", "Should any side effects appear, stop the treatment."], SHOULD, ["*Should any side effects occur, stop the treatment.*", "*Should any side effects occur, stop the treatment.*"], "Should any side effects occur, stop the treatment."),
      tl("c1ic-e5-q10", "Faraz qilaylik, sen million dollar yutding – nima qilarding?", ["Supposing you won a million dollars, what would you do?", "Supposing you won a million dollars – what would you do?", "Suppose you won a million dollars, what would you do?"], LINK, ["*Supposing you won a million dollars, what would you do?*", "*Supposing you won a million dollars, what would you do?*"], "Supposing you won a million dollars, what would you do?"),
    ]),
  ],
};
