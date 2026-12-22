import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 1 · Present simple or present continuous. Brings together A1 units 5–6 and 12; adds state verbs. */

const PS: Pair = ["Every day, usually, always → present simple.", "Har kuni, odatda, doim → present simple."];
const PC: Pair = ["Now, at the moment, these days → present continuous (am / is / are + -ing).", "Hozir, ayni paytda, shu kunlarda → present continuous (am / is / are + -ing)."];
const STATE: Pair = ["*like, love, know, want, need, understand* don't take *-ing*.", "*like, love, know, want, need, understand* *-ing* olmaydi."];

export const lesson: Lesson = {
  id: "a2-simple-continuous",
  n: 1,
  title: ["Present simple or present continuous", "Present simple yoki present continuous"],
  summary: [
    "When to say *I play* and when to say *I'm playing*: habits and facts against things happening now or around now.",
    "Qachon *I play*, qachon *I'm playing* deyish kerak: odatlar va faktlar hamda hozir yoki shu kunlarda boʻlayotgan ishlar.",
  ],
  glossary: { habit: "odat", "state verb": "holat feʼli", temporary: "vaqtinchalik" },
  sections: [
    sec("what",
      p("In A1 you learned two present tenses. **Present simple** is for habits and facts: *I **walk** to school.* **Present continuous** is for now and for these days: *I**'m walking** to school now.*",
        "A1 da ikki hozirgi zamonni oʻrgandingiz. **Present simple** – odatlar va faktlar uchun: *I **walk** to school.* **Present continuous** – hozir va shu kunlar uchun: *I**'m walking** to school now.*"),
      ex("My brother **plays** football every Sunday, but today he**'s playing** chess.", "Akam har yakshanba futbol oʻynaydi, lekin bugun shaxmat oʻynayapti.", ["Habit → *plays*; today → *'s playing*.", "Odat → *plays*; bugun → *'s playing*."])),
    sec("built",
      formula(["Two tenses side by side", "Ikki zamon yonma-yon"], [
        { form: "+", formula: "Present simple: I play / she plays", example: "She **reads** before bed.", uz: "U yotishdan oldin kitob oʻqiydi." },
        { form: "+", formula: "Present continuous: I'm playing / she's playing", example: "She**'s reading** now.", uz: "U hozir kitob oʻqiyapti." },
        { form: "-", formula: "don't / doesn't + verb · 'm not / isn't / aren't + -ing", example: "He **doesn't watch** TV. He **isn't watching** TV.", uz: "U televizor koʻrmaydi. U televizor koʻrmayapti." },
        { form: "?", formula: "Do / Does …? · Am / Is / Are … -ing?", example: "**Do** you **cook**? **Are** you **cooking**?", uz: "Ovqat pishirasanmi? Ovqat pishiryapsanmi?" }])),
    sec("forms",
      table(["Which one?", "Qaysi biri?"], ["Present simple", "Present continuous"], [["habits: *I get up at 7.*", "now: *I'm getting up.*"], ["facts: *Water boils at 100°C.*", "around now: *I'm reading a good book these days.*"], ["timetables: *The bus leaves at 8.*", "changes: *My English is getting better.*"]])),
    sec("more",
      p("**State verbs** describe feelings, thoughts and having, not actions. They stay in the present simple even for now.", "**Holat feʼllari** harakatni emas, his-tuygʻu, fikr va egalikni bildiradi. Ular hozir uchun ham present simple da qoladi."),
      words(["like / love / hate", "yoqtirmoq / sevmoq / yomon koʻrmoq"], ["want / need", "xohlamoq / kerak boʻlmoq"], ["know / understand", "bilmoq / tushunmoq"], ["believe / remember", "ishonmoq / eslamoq"], ["belong / own", "tegishli boʻlmoq / egalik qilmoq"]),
      ex("I **know** the answer. (not *I'm knowing*)", "Men javobni bilaman.", ["*know* is a state verb.", "*know* – holat feʼli."])),
    sec("exceptions",
      warn("*have* for owning is a state: *I have a cat.* But *have* for eating or doing is an action: *We**'re having** lunch.*", "Egalik maʼnosidagi *have* – holat: *I have a cat.* Lekin yeyish yoki qilish maʼnosidagi *have* – harakat: *We**'re having** lunch.*"),
      p("*think* = opinion → simple: *I think it's good.* *think* = the act of thinking → continuous: *I'm thinking about my plans.*", "*think* = fikr → simple: *I think it's good.* *think* = oʻylash jarayoni → continuous: *I'm thinking about my plans.*")),
    sec("use",
      p("When you describe a friend, use both: what they are like (simple) and what they are doing these days (continuous).", "Doʻstingizni tasvirlaganda ikkalasini ham ishlating: u qanday odam (simple) va shu kunlarda nima qilyapti (continuous)."),
      ex("Aziz **lives** in Andijan and **loves** music. This year he**'s learning** the guitar.", "Aziz Andijonda yashaydi va musiqani yaxshi koʻradi. Bu yil u gitara oʻrganyapti.", ["Facts → simple; this year → continuous.", "Faktlar → simple; bu yil → continuous."])),
    sec("signals",
      table(["Signal words", "Belgi soʻzlar"], ["Present simple", "Present continuous"], [["always, usually, often", "now, right now"], ["sometimes, never", "at the moment"], ["every day / week", "today, this week"], ["on Mondays", "these days, Look! Listen!"]])),
    sec("uzbek",
      diff(["Uzbek: *oʻqiyman* (habit) and *oʻqiyapman* (now) – two endings.", "English: *I read* and *I'm reading* – the same idea.", "But Uzbek says *bilyapman* sometimes; English never says *I'm knowing*."],
        ["Oʻzbekcha: *oʻqiyman* (odat) va *oʻqiyapman* (hozir) – ikki xil qoʻshimcha.", "Inglizcha: *I read* va *I'm reading* – xuddi shunday fikr.", "Lekin oʻzbekcha baʼzan *bilyapman* deydi; inglizcha hech qachon *I'm knowing* demaydi."])),
    sec("mistakes",
      mistake("I'm wanting a new phone.", "I **want** a new phone.", STATE),
      mistake("Look! The baby sleeps.", "Look! The baby**'s sleeping**.", ["*Look!* = now.", "*Look!* = hozir."]),
      mistake("She is go to school every day.", "She **goes** to school every day.", ["*every day* → present simple.", "*every day* → present simple."])),
    sec("summary",
      rule("Habits, facts, timetables → present simple. Now, these days, changes → present continuous. State verbs (like, know, want…) → present simple.",
        "Odatlar, faktlar, jadvallar → present simple. Hozir, shu kunlar, oʻzgarishlar → present continuous. Holat feʼllari (like, know, want…) → present simple.")),
  ],
  exercises: [
    exercise("a2sc-e1", 1, ["Simple or continuous?", "Simple yoki continuous?"], ["Write the verb in the right form.", "Feʼlni toʻgʻri shaklda yozing."], [
      t("a2sc-e1-q1", "My dad usually ___ to work by bus. (go)", ["goes"], PS, ["*usually* → **goes**.", "*usually* → **goes**."], "Dadam odatda ishga avtobusda boradi."),
      t("a2sc-e1-q2", "Be quiet! The baby ___ . (sleep)", ["is sleeping", "'s sleeping"], PC, ["*Be quiet!* = now → **is sleeping**.", "*Be quiet!* = hozir → **is sleeping**."], "Jim! Chaqaloq uxlayapti."),
      t("a2sc-e1-q3", "We ___ English on Mondays and Thursdays. (have)", ["have"], PS, ["A timetable → **have**.", "Jadval → **have**."], "Dushanba va payshanba kunlari ingliz tili darsimiz bor."),
      t("a2sc-e1-q4", "Look! It ___ . (snow)", ["is snowing", "'s snowing"], PC, ["*Look!* → **is snowing**.", "*Look!* → **is snowing**."], "Qara! Qor yogʻyapti."),
      t("a2sc-e1-q5", "This week my cousin ___ with us. (stay)", ["is staying", "'s staying"], PC, ["*this week* (for a short time) → **is staying**.", "*this week* (qisqa muddat) → **is staying**."], "Bu hafta amakivachcham biznikida turibdi."),
      t("a2sc-e1-q6", "Water ___ at 100 degrees. (boil)", ["boils"], PS, ["A fact → **boils**.", "Fakt → **boils**."], "Suv 100 darajada qaynaydi."),
      t("a2sc-e1-q7", "My English ___ better and better. (get)", ["is getting", "'s getting"], PC, ["A change → **is getting**.", "Oʻzgarish → **is getting**."], "Ingliz tilim tobora yaxshilanyapti."),
    ]),
    exercise("a2sc-e2", 2, ["State verbs", "Holat feʼllari"], ["Pick the right form.", "Toʻgʻri shaklni tanlang."], [
      c("a2sc-e2-q1", "I ___ the answer to this question.", ["know", "am knowing", "knowing"], STATE, ["*know* → **know**.", "*know* → **know**."], "Men bu savolning javobini bilaman."),
      c("a2sc-e2-q2", "She ___ a glass of water now.", ["wants", "is wanting", "want"], STATE, ["*want* → **wants**, even now.", "*want* → hozir ham **wants**."], "U hozir bir stakan suv xohlaydi."),
      c("a2sc-e2-q3", "We ___ lunch at the moment. Can I call you back?", ["are having", "have", "has"], ["*have lunch* is an action.", "*have lunch* – harakat."], ["Eating now → **are having**.", "Hozir ovqatlanish → **are having**."], "Hozir tushlik qilyapmiz. Keyinroq qoʻngʻiroq qilsam boʻladimi?"),
      c("a2sc-e2-q4", "This bag ___ to my sister.", ["belongs", "is belonging", "belong"], STATE, ["*belong* → **belongs**.", "*belong* → **belongs**."], "Bu sumka opamga tegishli."),
      c("a2sc-e2-q5", "I ___ about my summer plans. Can you help me?", ["am thinking", "think", "thinks"], ["Thinking in your head right now.", "Hozir boshda oʻylash."], ["The act of thinking → **am thinking**.", "Oʻylash jarayoni → **am thinking**."], "Yozgi rejalarim haqida oʻylayapman. Yordam bera olasanmi?"),
    ]),
    exercise("a2sc-e3", 3, ["Questions", "Savollar"], ["Pick the right question.", "Toʻgʻri savolni tanlang."], [
      c("a2sc-e3-q1", "___ you usually walk to school?", ["Do", "Are", "Is"], PS, ["*usually* → **Do**.", "*usually* → **Do**."], "Odatda maktabga piyoda borasanmi?"),
      c("a2sc-e3-q2", "What ___ you doing right now?", ["are", "do", "does"], PC, ["*right now* → **are** … doing.", "*right now* → **are** … doing."], "Hozir nima qilyapsan?"),
      c("a2sc-e3-q3", "___ your best friend like spicy food?", ["Does", "Is", "Do"], STATE, ["*like* → **Does** … like.", "*like* → **Does** … like."], "Eng yaqin doʻsting achchiq ovqatni yoqtiradimi?"),
      c("a2sc-e3-q4", "Where ___ your parents work?", ["do", "are", "does"], PS, ["*your parents* (they) → **do**.", "*your parents* (they) → **do**."], "Ota-onang qayerda ishlaydi?"),
      c("a2sc-e3-q5", "Why ___ she crying?", ["is", "does", "do"], PC, ["Now → **is** … crying.", "Hozir → **is** … crying."], "U nega yigʻlayapti?"),
    ]),
    exercise("a2sc-e4", 4, ["Negatives", "Inkor gaplar"], ["Write the negative.", "Inkor shaklini yozing."], [
      f("a2sc-e4-q1", "He watches TV in the evening. (−)", ["He doesn't watch TV in the evening.", "He does not watch TV in the evening."], PS, ["*doesn't* + *watch*.", "*doesn't* + *watch*."], "U kechqurun televizor koʻrmaydi."),
      f("a2sc-e4-q2", "They're playing outside. (−)", ["They aren't playing outside.", "They are not playing outside.", "They're not playing outside."], PC, ["*aren't* + *playing*.", "*aren't* + *playing*."], "Ular tashqarida oʻynashmayapti."),
      f("a2sc-e4-q3", "I understand this word. (−)", ["I don't understand this word.", "I do not understand this word."], STATE, ["*don't* + *understand*.", "*don't* + *understand*."], "Men bu soʻzni tushunmayman."),
      f("a2sc-e4-q4", "My sister is wearing her new dress. (−)", ["My sister isn't wearing her new dress.", "My sister is not wearing her new dress.", "My sister's not wearing her new dress."], PC, ["*isn't* + *wearing*.", "*isn't* + *wearing*."], "Opam yangi koʻylagini kiymagan."),
      f("a2sc-e4-q5", "We need more chairs. (−)", ["We don't need more chairs.", "We do not need more chairs."], STATE, ["*don't* + *need*.", "*don't* + *need*."], "Bizga koʻproq stul kerak emas."),
    ]),
    exercise("a2sc-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      rw("a2sc-e5-q1", "I am liking my new school.", false, STATE, ["*like* is a state verb: *I like…*", "*like* – holat feʼli: *I like…*"], "Yangi maktabim menga yoqadi."),
      m("a2sc-e5-q2", "Listen! Somebody sings in the garden.", 2, ["is singing"], PC, ["*Listen!* → *is singing*.", "*Listen!* → *is singing*."], "Eshit! Bogʻda kimdir qoʻshiq aytyapti."),
      rw("a2sc-e5-q3", "My mum is cooking plov every Friday.", false, PS, ["*every Friday* → *cooks*.", "*every Friday* → *cooks*."], "Onam har juma palov pishiradi."),
      rw("a2sc-e5-q4", "These days I'm reading a book about space.", true, PC, ["*These days* → *I'm reading*. Right!", "*These days* → *I'm reading*. Toʻgʻri!"], "Shu kunlarda kosmos haqida kitob oʻqiyapman."),
      rw("a2sc-e5-q5", "Do you understanding me?", false, STATE, ["*Do you understand me?*", "*Do you understand me?*"], "Meni tushunyapsanmi?"),
    ]),
    exercise("a2sc-e6", 6, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2sc-e6-q1", ["usually", "I", "at seven", "get up"], ["I usually get up at seven."], PS, ["*usually* before the verb.", "*usually* feʼldan oldin."], "Men odatda soat yettida turaman."),
      o("a2sc-e6-q2", ["is", "My brother", "for a test", "studying"], ["My brother is studying for a test."], PC, ["*is studying*.", "*is studying*."], "Akam testga tayyorlanyapti."),
      o("a2sc-e6-q3", ["you", "What", "doing", "are", "?"], ["What are you doing?"], PC, ["*What are you doing?*", "*What are you doing?*"], "Nima qilyapsan?"),
      o("a2sc-e6-q4", ["doesn't", "She", "coffee", "like"], ["She doesn't like coffee."], STATE, ["*doesn't like*.", "*doesn't like*."], "U qahvani yoqtirmaydi."),
    ]),
    exercise("a2sc-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2sc-e7-q1", "Men odatda kechqurun kitob oʻqiyman.", ["I usually read in the evening.", "I usually read books in the evening.", "I usually read a book in the evening."], PS, ["*I usually read in the evening.*", "*I usually read in the evening.*"], "I usually read in the evening."),
      tl("a2sc-e7-q2", "Hozir yomgʻir yogʻyapti.", ["It's raining now.", "It is raining now.", "It's raining at the moment.", "It is raining at the moment."], PC, ["*It's raining now.*", "*It's raining now.*"], "It's raining now."),
      tl("a2sc-e7-q3", "Men seni tushunmayapman.", ["I don't understand you.", "I do not understand you."], STATE, ["*understand* – state: *I don't understand you.*", "*understand* – holat: *I don't understand you.*"], "I don't understand you."),
      tl("a2sc-e7-q4", "Bu yil singlim suzishni oʻrganyapti.", ["This year my sister is learning to swim.", "My sister is learning to swim this year.", "This year my sister is learning how to swim.", "My sister is learning how to swim this year."], PC, ["*This year my sister is learning to swim.*", "*This year my sister is learning to swim.*"], "This year my sister is learning to swim."),
    ]),
  ],
};
