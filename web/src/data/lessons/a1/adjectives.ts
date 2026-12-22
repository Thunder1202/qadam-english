import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 13 · Adjectives (before a noun, after be), very / really, What does he look like? Builds on units 1–2. */

const BEFORE: Pair = ["The adjective goes **before** the noun: *long hair*.", "Sifat otdan **oldin** keladi: *long hair*."];
const NO_S: Pair = ["Adjectives never take *-s*: *two **big** dogs*.", "Sifatlar hech qachon *-s* olmaydi: *two **big** dogs*."];
const LOOK: Pair = ["*What does he look like?* asks about the face and body.", "*What does he look like?* tashqi koʻrinish haqida soʻraydi."];
const VERY: Pair = ["*very / really* go before the adjective.", "*very / really* sifatdan oldin keladi."];

export const lesson: Lesson = {
  id: "a1-adjectives",
  n: 13,
  title: ["Adjectives, very / really", "Sifatlar, very / really"],
  summary: [
    "How to describe people: *She's tall. He has got short black hair. My grandpa is very kind.*",
    "Odamlarni tasvirlashni oʻrganasiz: *She's tall. He has got short black hair. My grandpa is very kind.*",
  ],
  glossary: { adjective: "sifat", appearance: "tashqi koʻrinish", describe: "tasvirlamoq" },
  sections: [
    sec("what",
      p("An **adjective** says what someone or something is like: *tall, short, kind, new*. It goes **before a noun** or **after be**.",
        "**Sifat** kimdir yoki nimadir qandayligini aytadi: *tall, short, kind, new*. U **otdan oldin** yoki **be dan keyin** keladi."),
      ex("She has got **long** hair.", "Uning sochi uzun.", ["Before the noun *hair*.", "*hair* otidan oldin."]),
      ex("My brother is **tall**.", "Akam baland boʻyli.", ["After *is*.", "*is* dan keyin."])),
    sec("built",
      formula(["Two places", "Ikki joy"], [
        { form: "+", formula: "adjective + noun", example: "a **kind** teacher", uz: "mehribon oʻqituvchi" },
        { form: "+", formula: "be + adjective", example: "The teacher is **kind**.", uz: "Oʻqituvchi mehribon." }]),
      tip("Two adjectives? Size first, then colour: *long black hair*, *a big red bag*.", "Ikki sifat? Avval oʻlcham, keyin rang: *long black hair*, *a big red bag*.")),
    sec("forms",
      table(["Describing people", "Odamlarni tasvirlash"], ["", "English", "Uzbek"], [["height · boʻy", "tall / short", "baland / past boʻyli"], ["hair · soch", "long / short, straight / curly", "uzun / kalta, tekis / jingalak"], ["hair colour", "black, brown, fair, grey", "qora, jigarrang, sariq, oq (chal)"], ["eyes · koʻz", "brown, blue, green", "jigarrang, koʻk, yashil"], ["character · feʼl", "kind, funny, quiet, clever", "mehribon, kulgili, jim, aqlli"]])),
    sec("more",
      p("Make an adjective stronger with **very** or **really**: *very tall, really funny*.", "Sifatni **very** yoki **really** bilan kuchaytiring: *very tall, really funny*."),
      formula(["Asking", "Soʻrash"], [
        { form: "?", formula: "What does he / she look like?", example: "– He's tall. He has got curly hair.", uz: "U qanaqa? (tashqi koʻrinishi) – Baland boʻyli, sochi jingalak." },
        { form: "?", formula: "What is he / she like?", example: "– She's very kind.", uz: "U qanaqa odam? – Juda mehribon." }])),
    sec("exceptions",
      warn("No *-s* on adjectives: *two tall boys*, not *two talls boys*.", "Sifatga *-s* qoʻshilmaydi: *two tall boys*, *two talls boys* emas."),
      p("*He has got glasses* or *He wears glasses* – both are fine.", "*He has got glasses* yoki *He wears glasses* – ikkalasi ham toʻgʻri.")),
    sec("use",
      table(["Opposites", "Qarama-qarshi soʻzlar"], ["", ""], [["tall", "short"], ["long", "short"], ["young", "old"], ["happy", "sad"], ["quiet", "loud"], ["straight", "curly"]])),
    sec("signals",
      words(["very", "juda"], ["really", "rostdan, juda"], ["a bit", "biroz"], ["look like", "…ga oʻxshamoq (koʻrinishda)"], ["beard", "soqol"], ["glasses", "koʻzoynak"])),
    sec("uzbek",
      diff(["Uzbek: *sochi uzun* – the adjective can come after.", "English: *long hair* – the adjective always comes first.", "Uzbek *U baland* → English *He **is** tall* (don't forget *is*)."],
        ["Oʻzbekcha: *sochi uzun* – sifat keyin kelishi mumkin.", "Inglizcha: *long hair* – sifat doim oldin keladi.", "Oʻzbekcha *U baland* → inglizcha *He **is** tall* (*is* ni unutmang)."])),
    sec("mistakes",
      mistake("She has got hair long.", "She has got **long hair**.", ["Adjective before the noun.", "Sifat otdan oldin."]),
      mistake("They are talls.", "They are **tall**.", ["No *-s* on adjectives.", "Sifatga *-s* qoʻshilmaydi."]),
      mistake("He very tall.", "He **is** very tall.", ["Don't drop *is*.", "*is* ni tashlab ketmang."])),
    sec("summary",
      rule("Adjective + noun (long hair) or be + adjective (she is tall). No -s. very / really + adjective. What does he look like?",
        "Sifat + ot (long hair) yoki be + sifat (she is tall). -s yoʻq. very / really + sifat. What does he look like?")),
  ],
  exercises: [
    exercise("a1aj-e1", 1, ["Adjective before the noun", "Sifat otdan oldin"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1aj-e1-q1", ["has got", "She", "hair", "long"], ["She has got long hair."], BEFORE, ["*long* before *hair*.", "*long* – *hair* dan oldin."], "Uning sochi uzun."),
      o("a1aj-e1-q2", ["is", "a", "teacher", "He", "kind"], ["He is a kind teacher."], BEFORE, ["*a kind teacher*.", "*a kind teacher*."], "U mehribon oʻqituvchi."),
      o("a1aj-e1-q3", ["very", "My", "is", "brother", "tall"], ["My brother is very tall."], VERY, ["*very* before *tall*.", "*very* – *tall* dan oldin."], "Akam juda baland boʻyli."),
      o("a1aj-e1-q4", ["got", "I have", "eyes", "brown"], ["I have got brown eyes."], BEFORE, ["*brown eyes*.", "*brown eyes*."], "Mening koʻzlarim jigarrang."),
      o("a1aj-e1-q5", ["short", "has got", "Aziz", "hair", "black"], ["Aziz has got short black hair."], ["Size first, then colour.", "Avval oʻlcham, keyin rang."], ["*short black hair*.", "*short black hair*."], "Azizning sochi kalta va qora."),
    ]),
    exercise("a1aj-e2", 2, ["Opposites", "Qarama-qarshi soʻzlar"], ["Write the opposite.", "Qarama-qarshi soʻzni yozing."], [
      t("a1aj-e2-q1", "My dad is tall, but my mum is ___ .", ["short"], ["tall ↔ ?", "tall ↔ ?"], ["*tall* ↔ **short**.", "*tall* ↔ **short**."], "Dadam baland boʻyli, lekin onam past boʻyli."),
      t("a1aj-e2-q2", "My hair is straight, but my sister's hair is ___ .", ["curly"], ["straight ↔ ?", "straight ↔ ?"], ["*straight* ↔ **curly**.", "*straight* ↔ **curly**."], "Mening sochim tekis, opamniki esa jingalak."),
      t("a1aj-e2-q3", "My grandpa is old, but my cousin is ___ .", ["young"], ["old ↔ ?", "old ↔ ?"], ["*old* ↔ **young**.", "*old* ↔ **young**."], "Bobom keksa, amakivachcham esa yosh."),
      t("a1aj-e2-q4", "Bobur is loud, but his brother is ___ .", ["quiet"], ["loud ↔ ?", "loud ↔ ?"], ["*loud* ↔ **quiet**.", "*loud* ↔ **quiet**."], "Bobur shovqinli, ukasi esa jim."),
      t("a1aj-e2-q5", "I'm happy today, but my friend is ___ .", ["sad"], ["happy ↔ ?", "happy ↔ ?"], ["*happy* ↔ **sad**.", "*happy* ↔ **sad**."], "Men bugun xursandman, doʻstim esa xafa."),
      t("a1aj-e2-q6", "This bag is new, but that bag is ___ .", ["old"], ["new ↔ ?", "new ↔ ?"], ["*new* ↔ **old**.", "*new* ↔ **old**."], "Bu sumka yangi, ana u sumka esa eski."),
      t("a1aj-e2-q7", "My sister's hair is long, but my hair is ___ .", ["short"], ["long ↔ ?", "long ↔ ?"], ["*long* ↔ **short**.", "*long* ↔ **short**."], "Singlimning sochi uzun, meniki esa kalta."),
    ]),
    exercise("a1aj-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1aj-e3-q1", "She has got ___ .", ["blue eyes", "eyes blue", "blues eyes"], BEFORE, ["**blue eyes**.", "**blue eyes**."], "Uning koʻzlari koʻk."),
      c("a1aj-e3-q2", "I have got two ___ cats.", ["small", "smalls", "small's"], NO_S, ["No *-s*: **small**.", "*-s* yoʻq: **small**."], "Mening ikkita kichkina mushugim bor."),
      c("a1aj-e3-q3", "What does your teacher look like? – ___", ["She's tall with fair hair.", "She's very kind.", "She likes music."], LOOK, ["*look like* → face and body.", "*look like* → tashqi koʻrinish."], "Oʻqituvchingiz qanaqa? – Baland boʻyli, sochi sariq."),
      c("a1aj-e3-q4", "What is your grandma like? – ___", ["She's really kind.", "She's got grey hair.", "She's short."], ["*What is she like?* asks about the person inside.", "*What is she like?* feʼl-atvor haqida soʻraydi."], ["Character → **She's really kind.**", "Fe'l → **She's really kind.**"], "Buvingiz qanaqa odam? – Juda mehribon."),
      c("a1aj-e3-q5", "My uncle ___ very funny.", ["is", "has", "–"], ["be + adjective.", "be + sifat."], ["*is* + *very funny*.", "*is* + *very funny*."], "Togʻam juda kulgili."),
      c("a1aj-e3-q6", "He's got a long ___ .", ["beard", "eyes", "tall"], ["Something on a man's face…", "Erkakning yuzidagi narsa…"], ["*a long beard* = uzun soqol.", "*a long beard* = uzun soqol."], "Uning uzun soqoli bor."),
    ]),
    exercise("a1aj-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1aj-e4-q1", "My sisters are very talls.", 4, ["tall"], NO_S, ["No *-s* on adjectives.", "Sifatga *-s* qoʻshilmaydi."], "Opalarim juda baland boʻyli."),
      m("a1aj-e4-q2", "She has got three smalls dogs.", 4, ["small"], NO_S, ["No *-s* on adjectives: *three small dogs*.", "Sifatga *-s* qoʻshilmaydi: *three small dogs*."], "Uning uchta kichkina iti bor."),
      rw("a1aj-e4-q3", "She has got hair long and black.", false, BEFORE, ["*She has got long black hair.*", "*She has got long black hair.*"], "Uning sochi uzun va qora."),
      rw("a1aj-e4-q4", "My grandpa is short and has got a grey beard.", true, BEFORE, ["*a grey beard* – right!", "*a grey beard* – toʻgʻri!"], "Bobom past boʻyli, soqoli oq."),
      rw("a1aj-e4-q5", "My friend very clever.", false, ["Is a verb missing?", "Feʼl tushib qolmadimi?"], ["*My friend **is** very clever.*", "*My friend **is** very clever.*"], "Doʻstim juda aqlli."),
      rw("a1aj-e4-q6", "What does your brother look like?", true, LOOK, ["*does* + *look like*. Right!", "*does* + *look like*. Toʻgʻri!"], "Akang qanaqa (koʻrinishda)?"),
    ]),
    exercise("a1aj-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1aj-e5-q1", "Akam juda baland boʻyli.", ["My brother is very tall.", "My brother is really tall."], VERY, ["*My brother is very tall.*", "*My brother is very tall.*"], "My brother is very tall."),
      tl("a1aj-e5-q2", "Uning (qiz) sochi uzun va qora.", ["She has got long black hair.", "She's got long black hair.", "She has long black hair.", "Her hair is long and black."], BEFORE, ["*She has got long black hair.*", "*She has got long black hair.*"], "She has got long black hair."),
      tl("a1aj-e5-q3", "Oʻqituvchingiz qanaqa (koʻrinishda)?", ["What does your teacher look like?"], LOOK, ["*What does your teacher look like?*", "*What does your teacher look like?*"], "What does your teacher look like?"),
      tl("a1aj-e5-q4", "Bobom juda kulgili.", ["My grandpa is very funny.", "My grandfather is very funny.", "My grandpa is really funny.", "My grandfather is really funny."], VERY, ["*My grandpa is very funny.*", "*My grandpa is very funny.*"], "My grandpa is very funny."),
      tl("a1aj-e5-q5", "Mening ikkita kichkina mushugim bor.", ["I have got two small cats.", "I've got two small cats.", "I have two small cats."], NO_S, ["*I have got two small cats.*", "*I have got two small cats.*"], "I have got two small cats."),
      tl("a1aj-e5-q6", "Uning (oʻgʻil bola) koʻzlari jigarrang.", ["He has got brown eyes.", "He's got brown eyes.", "He has brown eyes.", "His eyes are brown."], BEFORE, ["*He has got brown eyes.*", "*He has got brown eyes.*"], "He has got brown eyes."),
    ]),
  ],
};
