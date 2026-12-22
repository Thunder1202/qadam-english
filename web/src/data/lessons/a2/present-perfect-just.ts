import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 18 · Present perfect with just, already, yet; recent news. Builds on unit 6 (ever / never). */

const JUST: Pair = ["*just* = a very short time ago: *have / has + just + participle*.", "*just* = juda yaqinda: *have / has + just + 3-shakl*."];
const ALR: Pair = ["*already* = sooner than expected: *I've already done it.*", "*already* = kutilganidan oldin: *I've already done it.*"];
const YET: Pair = ["*yet* at the end of questions and negatives: *Have you finished yet? I haven't finished yet.*", "*yet* savol va inkor oxirida: *Have you finished yet? I haven't finished yet.*"];
const HAS: Pair = ["he / she / it → *has*; I / you / we / they → *have*.", "he / she / it → *has*; I / you / we / they → *have*."];
const PART: Pair = ["Participles: *buy → bought, make → made, send → sent, write → written, do → done, get → got*.", "3-shakllar: *buy → bought, make → made, send → sent, write → written, do → done, get → got*."];

export const lesson: Lesson = {
  id: "a2-present-perfect-just",
  n: 18,
  title: ["Present perfect: just, already, yet", "Present perfect: just, already, yet"],
  summary: [
    "How to talk about things done (or not done) up to now, like before a celebration: *I've just made the cake. We've already sent the invitations. Have you bought the balloons yet?*",
    "Hozirgacha qilingan (yoki qilinmagan) ishlar haqida gapirishni oʻrganasiz, masalan bayram oldidan: *I've just made the cake. We've already sent the invitations. Have you bought the balloons yet?*",
  ],
  glossary: { recent: "yaqinda boʻlgan", already: "allaqachon", yet: "hali" },
  sections: [
    sec("what",
      p("In unit 6 you used the present perfect for experiences. It also talks about **recent things** that matter **now**. Three little words help: **just** (a moment ago), **already** (earlier than expected) and **yet** (until now – in questions and negatives).",
        "6-darsda present perfect ni tajriba uchun ishlatdingiz. U **hozir** muhim boʻlgan **yaqindagi ishlar** haqida ham gapiradi. Uchta kichik soʻz yordam beradi: **just** (hozirgina), **already** (kutilganidan oldin) va **yet** (hozirgacha – savol va inkorda)."),
      ex("I**'ve just finished** my homework.", "Hozirgina uy vazifamni tugatdim.", ["*just* = a minute ago.", "*just* = bir daqiqa oldin."]),
      ex("**Have** you **bought** a present **yet**? – No, not **yet**.", "Sovgʻa sotib oldingmi? – Yoʻq, hali.", ["*yet* at the end.", "*yet* oxirida."])),
    sec("built",
      formula(["Where do the words go?", "Soʻzlar qayerda turadi?"], [
        { form: "+", formula: "have / has + just / already + participle", example: "She**'s already sent** the invitations.", uz: "U taklifnomalarni allaqachon joʻnatgan." },
        { form: "-", formula: "haven't / hasn't + participle + yet", example: "We **haven't decorated** the room **yet**.", uz: "Biz xonani hali bezamadik." },
        { form: "?", formula: "Have / Has + subject + participle + yet?", example: "**Has** Dad **come** home **yet**?", uz: "Dadam uyga keldimi?" }])),
    sec("forms",
      table(["Before the party", "Bazm oldidan"], ["Done ✓", "Not done ✗"], [["We've already invited 20 guests.", "We haven't bought the drinks yet."], ["Mum has just made the plov.", "Dad hasn't come back yet."], ["I've already decorated the cake.", "My sister hasn't got dressed yet."], ["They've just arrived!", "Has anyone found the candles yet?"]]),
      tip("Short answers: *Yes, I have. / No, not yet. / No, I haven't.*", "Qisqa javoblar: *Yes, I have. / No, not yet. / No, I haven't.*")),
    sec("more",
      p("Use the present perfect for **news**: *Guess what! Aziz **has won** the competition!* Then give details in the past simple: *He **won** it yesterday in Tashkent.*", "Present perfect ni **yangiliklar** uchun ishlating: *Guess what! Aziz **has won** the competition!* Keyin tafsilotlarni past simple da bering: *He **won** it yesterday in Tashkent.*")),
    sec("exceptions",
      warn("Not with a finished time (unit 6): *I **finished** it yesterday*, not *I've finished it yesterday*.", "Tugagan vaqt bilan emas (6-dars): *I **finished** it yesterday*, *I've finished it yesterday* emas."),
      p("*already* in positive sentences and questions of surprise; *yet* in negatives and normal questions: *You've finished **already**? Have you finished **yet**?*", "*already* – darak gap va hayrat savollarida; *yet* – inkor va oddiy savollarda.")),
    sec("use",
      table(["Celebrations in Uzbekistan", "Oʻzbekistondagi bayramlar"], ["Preparation", "Present perfect"], [["Navruz: sumalak", "Grandma has already started cooking the sumalak."], ["A birthday", "We've just bought the cake and candles."], ["A wedding", "They haven't sent the invitations yet."], ["Independence Day", "Have you seen the fireworks yet?"]])),
    sec("signals",
      words(["just", "hozirgina"], ["already", "allaqachon"], ["yet", "hali (inkorda); …dimi (savolda)"], ["not yet", "hali emas"], ["recently", "yaqinda"], ["Guess what!", "Bilasanmi nima boʻldi!"])),
    sec("uzbek",
      diff(["Uzbek: *hozirgina tugatdim, allaqachon joʻnatdim, hali sotib olmadim*.", "English: *I've just finished, I've already sent, I haven't bought it yet.*", "Uzbek *hali* is at the start; English *yet* goes at the **end**."],
        ["Oʻzbekcha: *hozirgina tugatdim, allaqachon joʻnatdim, hali sotib olmadim*.", "Inglizcha: *I've just finished, I've already sent, I haven't bought it yet.*", "Oʻzbekcha *hali* boshida; inglizcha *yet* **oxirida** keladi."])),
    sec("mistakes",
      mistake("I've finished just my homework.", "I've **just finished** my homework.", JUST),
      mistake("Have you yet bought the cake?", "Have you bought the cake **yet**?", YET),
      mistake("She has already wrote the cards.", "She has already **written** the cards.", PART)),
    sec("summary",
      rule("have / has + just / already + participle. haven't + participle + yet. Have you … yet? News → present perfect; details with a time → past simple.",
        "have / has + just / already + 3-shakl. haven't + 3-shakl + yet. Have you … yet? Yangilik → present perfect; vaqtli tafsilot → past simple.")),
  ],
  exercises: [
    exercise("a2pj-e1", 1, ["just, already or yet?", "just, already yoki yet?"], ["Write just, already or yet.", "just, already yoki yet ni yozing."], [
      t("a2pj-e1-q1", "Have you finished your homework ___ ?", ["yet"], YET, ["A question → **yet**.", "Savol → **yet**."], "Uy vazifangni tugatdingmi?"),
      t("a2pj-e1-q2", "I haven't bought a present ___ .", ["yet"], YET, ["A negative → **yet**.", "Inkor → **yet**."], "Hali sovgʻa sotib olmadim."),
      t("a2pj-e1-q3", "Hurry up! The guests have ___ arrived. They're at the door.", ["just"], JUST, ["A moment ago → **just**.", "Hozirgina → **just**."], "Shoshil! Mehmonlar hozirgina keldi. Ular eshik oldida."),
      t("a2pj-e1-q4", "You don't need to call Grandma. I've ___ called her.", ["already"], ALR, ["Done before → **already**.", "Oldinroq qilingan → **already**."], "Buvimga qoʻngʻiroq qilishing shart emas. Men allaqachon qoʻngʻiroq qildim."),
      t("a2pj-e1-q5", "Has the film started ___ ?", ["yet"], YET, ["A question → **yet**.", "Savol → **yet**."], "Film boshlandimi?"),
      t("a2pj-e1-q6", "Wow, you've ___ finished? That was fast!", ["already"], ALR, ["Sooner than expected → **already**.", "Kutilganidan oldin → **already**."], "Voy, allaqachon tugatdingmi? Juda tez!"),
      t("a2pj-e1-q7", "The baby has ___ fallen asleep. Be quiet!", ["just"], JUST, ["A moment ago → **just**.", "Hozirgina → **just**."], "Chaqaloq hozirgina uxlab qoldi. Jim!"),
    ]),
    exercise("a2pj-e2", 2, ["have / has + participle", "have / has + 3-shakl"], ["Write the present perfect.", "Present perfect ni yozing."], [
      t("a2pj-e2-q1", "We ___ the invitations. (already / send)", ["have already sent", "'ve already sent"], PART, ["**have already sent**.", "**have already sent**."], "Taklifnomalarni allaqachon joʻnatdik."),
      t("a2pj-e2-q2", "Mum ___ the cake. (just / make)", ["has just made", "'s just made"], HAS, ["**has just made**.", "**has just made**."], "Onam hozirgina tort tayyorladi."),
      t("a2pj-e2-q3", "My brother ___ his room yet. (not / clean)", ["hasn't cleaned", "has not cleaned"], YET, ["**hasn't cleaned**.", "**hasn't cleaned**."], "Akam hali xonasini yigʻishtirmadi."),
      t("a2pj-e2-q4", "I ___ my new phone yet. (not / get)", ["haven't got", "have not got", "haven't gotten"], PART, ["**haven't got**.", "**haven't got**."], "Hali yangi telefonimni olmadim."),
      t("a2pj-e2-q5", "They ___ the fireworks. (just / see)", ["have just seen", "'ve just seen"], PART, ["**have just seen**.", "**have just seen**."], "Ular hozirgina mushakbozlikni koʻrishdi."),
      t("a2pj-e2-q6", "She ___ the birthday cards. (already / write)", ["has already written", "'s already written"], PART, ["**has already written**.", "**has already written**."], "U tabriknomalarni allaqachon yozib boʻlgan."),
    ]),
    exercise("a2pj-e3", 3, ["Pick the right answer", "Toʻgʻri javobni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2pj-e3-q1", "Have you done the shopping yet? – No, not ___ .", ["yet", "already", "just"], YET, ["*No, not **yet**.*", "*No, not **yet**.*"], "Xaridni qildingmi? – Yoʻq, hali."),
      c("a2pj-e3-q2", "___ your sister arrived yet?", ["Has", "Have", "Did"], HAS, ["*your sister* → **Has**.", "*your sister* → **Has**."], "Opang keldimi?"),
      c("a2pj-e3-q3", "I've ___ eaten. I'm not hungry.", ["already", "yet", "ever"], ALR, ["**already** eaten.", "**already** eaten."], "Men allaqachon ovqatlandim. Qornim och emas."),
      c("a2pj-e3-q4", "Guess what! Aziz ___ the competition!", ["has won", "won yesterday", "have won"], ["News → present perfect.", "Yangilik → present perfect."], ["News → **has won**.", "Yangilik → **has won**."], "Bilasanmi! Aziz musobaqada gʻolib boʻldi!"),
      c("a2pj-e3-q5", "I ___ the cake yesterday.", ["made", "have made", "have just made"], ["*yesterday* → past simple.", "*yesterday* → past simple."], ["*yesterday* → **made**.", "*yesterday* → **made**."], "Tortni kecha tayyorladim."),
      c("a2pj-e3-q6", "Have you invited Malika? – Yes, I ___ .", ["have", "did", "has"], HAS, ["*Yes, I **have**.*", "*Yes, I **have**.*"], "Malikani taklif qildingmi? – Ha."),
    ]),
    exercise("a2pj-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2pj-e4-q1", "She have just called me.", 1, ["has"], HAS, ["*She* → *has*.", "*She* → *has*."], "U menga hozirgina qoʻngʻiroq qildi."),
      m("a2pj-e4-q2", "We haven't decorated the room already.", 5, ["yet"], YET, ["A negative → *yet*.", "Inkor → *yet*."], "Biz xonani hali bezamadik."),
      m("a2pj-e4-q3", "I've already buy the balloons.", 2, ["bought"], PART, ["*buy* → *bought*.", "*buy* → *bought*."], "Sharlarni allaqachon sotib oldim."),
      rw("a2pj-e4-q4", "Has the party started yet?", true, YET, ["Right!", "Toʻgʻri!"], "Bazm boshlandimi?"),
      rw("a2pj-e4-q5", "I've finished it yesterday.", false, ["*yesterday* → past simple.", "*yesterday* → past simple."], ["*I finished it yesterday.*", "*I finished it yesterday.*"], "Uni kecha tugatdim."),
    ]),
    exercise("a2pj-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2pj-e5-q1", "Men hozirgina uy vazifamni tugatdim.", ["I've just finished my homework.", "I have just finished my homework."], JUST, ["*I've just finished my homework.*", "*I've just finished my homework.*"], "I've just finished my homework."),
      tl("a2pj-e5-q2", "Sovgʻa sotib oldingmi?", ["Have you bought a present yet?", "Have you bought the present yet?", "Have you bought a gift yet?", "Have you bought a present?"], YET, ["*Have you bought a present yet?*", "*Have you bought a present yet?*"], "Have you bought a present yet?"),
      tl("a2pj-e5-q3", "Biz hali xonani bezamadik.", ["We haven't decorated the room yet.", "We have not decorated the room yet."], YET, ["*We haven't decorated the room yet.*", "*We haven't decorated the room yet.*"], "We haven't decorated the room yet."),
      tl("a2pj-e5-q4", "Mehmonlar allaqachon kelishdi.", ["The guests have already arrived.", "The guests have already come.", "The guests are already here."], ALR, ["*The guests have already arrived.*", "*The guests have already arrived.*"], "The guests have already arrived."),
      tl("a2pj-e5-q5", "Yoʻq, hali emas.", ["No, not yet."], YET, ["*No, not yet.*", "*No, not yet.*"], "No, not yet."),
      tl("a2pj-e5-q6", "Onam hozirgina palov pishirdi.", ["Mum has just made plov.", "My mum has just made plov.", "Mum has just cooked plov.", "My mum has just cooked plov.", "Mum's just made plov.", "My mum has just made the plov."], JUST, ["*Mum has just made plov.*", "*Mum has just made plov.*"], "Mum has just made plov."),
      tl("a2pj-e5-q7", "Dadang uyga keldimi?", ["Has your dad come home yet?", "Has your dad got home yet?", "Has your dad come home?", "Has your father come home yet?", "Is your dad home yet?"], YET, ["*Has your dad come home yet?*", "*Has your dad come home yet?*"], "Has your dad come home yet?"),
      tl("a2pj-e5-q8", "Men uni allaqachon koʻrganman.", ["I've already seen it.", "I have already seen it.", "I've already watched it.", "I have already watched it."], ALR, ["*I've already seen it.*", "*I've already seen it.*"], "I've already seen it."),
      tl("a2pj-e5-q9", "U hali tabriknomalarni yozmadi.", ["She hasn't written the cards yet.", "He hasn't written the cards yet.", "She has not written the cards yet.", "He has not written the cards yet.", "She hasn't written the birthday cards yet."], PART, ["*She hasn't written the cards yet.*", "*She hasn't written the cards yet.*"], "She hasn't written the cards yet."),
      tl("a2pj-e5-q10", "Bilasanmi! Akam ishga kirdi!", ["Guess what! My brother has got a job!", "Guess what! My brother has found a job!", "Guess what! My brother's got a job!", "Guess what! My brother has got a new job!"], ["News → present perfect.", "Yangilik → present perfect."], ["*Guess what! My brother has got a job!*", "*Guess what! My brother has got a job!*"], "Guess what! My brother has got a job!"),
      tl("a2pj-e5-q11", "Biz kecha sharlarni sotib oldik.", ["We bought the balloons yesterday.", "Yesterday we bought the balloons.", "We bought balloons yesterday."], ["*yesterday* → past simple.", "*yesterday* → past simple."], ["*We bought the balloons yesterday.*", "*We bought the balloons yesterday.*"], "We bought the balloons yesterday."),
    ]),
  ],
};
