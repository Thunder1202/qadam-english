import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 5 · Countable / uncountable nouns: some / any, much / many, a few / a little, How much / How many. Builds on A1 unit 8. */

const CNT: Pair = ["Countable: you can count it (an egg, two eggs).", "Sanaladigan: sanash mumkin (an egg, two eggs)."];
const UNC: Pair = ["Uncountable: no *a*, no plural (water, rice, milk, sugar).", "Sanalmaydigan: *a* yoʻq, koʻplik yoʻq (water, rice, milk, sugar)."];
const MANY: Pair = ["*many* + plural countable.", "*many* + koʻplikdagi sanaladigan."];
const MUCH: Pair = ["*much* + uncountable (mostly in questions and negatives).", "*much* + sanalmaydigan (asosan savol va inkorda)."];
const FEW: Pair = ["*a few* + countable; *a little* + uncountable.", "*a few* + sanaladigan; *a little* + sanalmaydigan."];
const ANY: Pair = ["*some* in positive sentences; *any* in questions and negatives.", "*some* – darak gapda; *any* – savol va inkorda."];

export const lesson: Lesson = {
  id: "a2-quantities",
  n: 5,
  title: ["Countable and uncountable nouns", "Sanaladigan va sanalmaydigan otlar"],
  summary: [
    "How to talk about amounts when you cook or shop: *How many eggs? How much rice? a few tomatoes, a little salt*.",
    "Ovqat pishirganda yoki xarid qilganda miqdor haqida gapirishni oʻrganasiz: *How many eggs? How much rice? a few tomatoes, a little salt*.",
  ],
  glossary: { countable: "sanaladigan", uncountable: "sanalmaydigan", amount: "miqdor", ingredient: "masalliq" },
  sections: [
    sec("what",
      p("Some nouns are **countable**: *one carrot, three carrots*. Some are **uncountable**: *rice, water, oil, salt*. You can't say *a rice* or *two waters* about the stuff itself.",
        "Baʼzi otlar **sanaladigan**: *one carrot, three carrots*. Baʼzilari **sanalmaydigan**: *rice, water, oil, salt*. Moddaning oʻzi haqida *a rice* yoki *two waters* deb boʻlmaydi."),
      ex("For plov you need **some** rice, **some** oil, **a few** carrots and **a little** salt.", "Palov uchun biroz guruch, biroz yogʻ, bir nechta sabzi va ozgina tuz kerak.", ["*rice, oil, salt* → uncountable; *carrots* → countable.", "*rice, oil, salt* → sanalmaydigan; *carrots* → sanaladigan."])),
    sec("built",
      table(["Countable or uncountable?", "Sanaladiganmi yoki sanalmaydiganmi?"], ["Countable", "Uncountable"], [["an egg, eggs", "milk, water, juice"], ["a carrot, carrots", "rice, bread, meat"], ["an onion, onions", "oil, salt, sugar"], ["a potato, potatoes", "flour, butter, cheese"], ["a recipe, recipes", "money, time, information"]])),
    sec("forms",
      formula(["How much and how many", "How much va how many"], [
        { form: "?", formula: "How many + plural?", example: "**How many** eggs do we need?", uz: "Bizga nechta tuxum kerak?" },
        { form: "?", formula: "How much + uncountable?", example: "**How much** sugar do you want?", uz: "Qancha shakar xohlaysiz?" },
        { form: "+", formula: "a lot of / lots of + both", example: "There's **a lot of** rice and **a lot of** onions.", uz: "Guruch ham, piyoz ham koʻp." },
        { form: "-", formula: "not many / not much", example: "There **aren't many** potatoes. There **isn't much** milk.", uz: "Kartoshka koʻp emas. Sut koʻp emas." }])),
    sec("more",
      p("To count uncountable things, use a container or a piece: *a bottle of water, a cup of tea, a kilo of rice, a piece of bread, a loaf of bread*.", "Sanalmaydigan narsalarni sanash uchun idish yoki boʻlak ishlatiladi: *a bottle of water, a cup of tea, a kilo of rice, a piece of bread, a loaf of bread*."),
      words(["a bottle of", "bir shisha"], ["a cup of", "bir piyola"], ["a glass of", "bir stakan"], ["a kilo of", "bir kilo"], ["a piece of", "bir boʻlak"], ["a packet of", "bir paket"])),
    sec("exceptions",
      warn("Uncountable nouns take a singular verb: *The rice **is** ready*, not *are*.", "Sanalmaydigan otlar birlikdagi feʼl bilan keladi: *The rice **is** ready*, *are* emas."),
      p("*fruit, bread, money, homework, advice, news* are uncountable in English, even if they are countable in Uzbek.", "*fruit, bread, money, homework, advice, news* inglizchada sanalmaydi, oʻzbekchada sanalsa ham."),
      tip("Offers and requests use *some* in questions: *Would you like **some** tea?*", "Taklif va iltimoslarda savolda ham *some*: *Would you like **some** tea?*")),
    sec("use",
      p("In a recipe you list the ingredients, then the steps (imperatives from A1):", "Retseptda avval masalliqlar, keyin qadamlar beriladi (A1 dagi buyruq gaplar):"),
      ex("You need 500 grams of meat, a kilo of rice, a few carrots and a little oil. **Cut** the meat, **fry** it…", "500 gramm goʻsht, bir kilo guruch, bir nechta sabzi va ozgina yogʻ kerak. Goʻshtni toʻgʻrang, qovuring…", ["Amounts + imperatives.", "Miqdorlar + buyruq gaplar."])),
    sec("signals",
      table(["Which word goes with which noun?", "Qaysi soʻz qaysi ot bilan?"], ["Word", "Countable (eggs)", "Uncountable (milk)"], [["many", "✓", "✗"], ["much", "✗", "✓"], ["a few", "✓", "✗"], ["a little", "✗", "✓"], ["some / any / a lot of", "✓", "✓"]])),
    sec("uzbek",
      diff(["Uzbek uses *nechta* for things you count and *qancha* for both.", "English: *How many* + countable, *How much* + uncountable.", "Uzbek *nonlar*, *pullar* are fine; English *bread* and *money* have no plural."],
        ["Oʻzbekcha sanaladigan narsalar uchun *nechta*, ikkalasi uchun *qancha* deydi.", "Inglizcha: *How many* + sanaladigan, *How much* + sanalmaydigan.", "Oʻzbekcha *nonlar*, *pullar* toʻgʻri; inglizcha *bread* va *money* koʻplik olmaydi."])),
    sec("mistakes",
      mistake("How much eggs do you need?", "How **many** eggs do you need?", MANY),
      mistake("Can I have a bread, please?", "Can I have **some** bread / **a piece of** bread, please?", UNC),
      mistake("I have a few money.", "I have **a little** money.", FEW)),
    sec("summary",
      rule("Countable: a / an, plurals, many, a few, How many. Uncountable: no a / no plural, much, a little, How much. Both: some, any, a lot of.",
        "Sanaladigan: a / an, koʻplik, many, a few, How many. Sanalmaydigan: a yoʻq / koʻplik yoʻq, much, a little, How much. Ikkalasi: some, any, a lot of.")),
  ],
  exercises: [
    exercise("a2qt-e1", 1, ["Countable or uncountable?", "Sanaladiganmi yoki sanalmaydiganmi?"], ["Is the sentence right?", "Gap toʻgʻrimi?"], [
      rw("a2qt-e1-q1", "I'd like an apple, please.", true, CNT, ["*apple* is countable. Right!", "*apple* sanaladi. Toʻgʻri!"], "Bitta olma bering, iltimos."),
      rw("a2qt-e1-q2", "We need two rices for plov.", false, UNC, ["*rice* is uncountable: *two kilos of rice*.", "*rice* sanalmaydi: *two kilos of rice*."], "Palov uchun ikki kilo guruch kerak."),
      rw("a2qt-e1-q3", "The milk is in the fridge.", true, UNC, ["*milk is*. Right!", "*milk is*. Toʻgʻri!"], "Sut muzlatgichda."),
      rw("a2qt-e1-q4", "My teacher gave me a lot of homeworks.", false, UNC, ["*homework* has no plural: *a lot of homework*.", "*homework* koʻplik olmaydi: *a lot of homework*."], "Oʻqituvchim menga koʻp uy vazifasi berdi."),
      rw("a2qt-e1-q5", "There are three onions on the table.", true, CNT, ["*onions* countable. Right!", "*onions* sanaladi. Toʻgʻri!"], "Stolda uchta piyoz bor."),
    ]),
    exercise("a2qt-e2", 2, ["much or many?", "much yoki many?"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2qt-e2-q1", "How ___ potatoes do we need?", ["many", "much", "a little"], MANY, ["*potatoes* → **many**.", "*potatoes* → **many**."], "Bizga nechta kartoshka kerak?"),
      c("a2qt-e2-q2", "How ___ water do you drink every day?", ["much", "many", "a few"], MUCH, ["*water* → **much**.", "*water* → **much**."], "Har kuni qancha suv ichasan?"),
      c("a2qt-e2-q3", "There isn't ___ sugar in my tea.", ["much", "many", "a few"], MUCH, ["*sugar* → **much**.", "*sugar* → **much**."], "Choyimda shakar koʻp emas."),
      c("a2qt-e2-q4", "I don't have ___ friends in this city.", ["many", "much", "a little"], MANY, ["*friends* → **many**.", "*friends* → **many**."], "Bu shaharda doʻstlarim koʻp emas."),
      c("a2qt-e2-q5", "How ___ is this bag? – It's 50,000 sum.", ["much", "many", "lot"], MUCH, ["Price → *How **much** is…?*", "Narx → *How **much** is…?*"], "Bu sumka qancha turadi? – 50 000 soʻm."),
      c("a2qt-e2-q6", "How ___ people came to the party?", ["many", "much", "a little"], MANY, ["*people* is plural → **many**.", "*people* koʻplik → **many**."], "Bazmga necha kishi keldi?"),
    ]),
    exercise("a2qt-e3", 3, ["a few or a little?", "a few yoki a little?"], ["Write a few or a little.", "a few yoki a little ni yozing."], [
      t("a2qt-e3-q1", "Add ___ salt to the soup.", ["a little"], FEW, ["*salt* → **a little**.", "*salt* → **a little**."], "Shoʻrvaga ozgina tuz qoʻshing."),
      t("a2qt-e3-q2", "I bought ___ tomatoes for the salad.", ["a few"], FEW, ["*tomatoes* → **a few**.", "*tomatoes* → **a few**."], "Salat uchun bir nechta pomidor sotib oldim."),
      t("a2qt-e3-q3", "We have ___ time before the film starts.", ["a little"], FEW, ["*time* → **a little**.", "*time* → **a little**."], "Film boshlanishiga ozgina vaqtimiz bor."),
      t("a2qt-e3-q4", "She invited ___ friends to her birthday.", ["a few"], FEW, ["*friends* → **a few**.", "*friends* → **a few**."], "U tugʻilgan kuniga bir nechta doʻstini taklif qildi."),
      t("a2qt-e3-q5", "Can I have ___ milk in my coffee?", ["a little", "some"], FEW, ["*milk* → **a little**.", "*milk* → **a little**."], "Qahvamga ozgina sut qoʻshsam boʻladimi?"),
    ]),
    exercise("a2qt-e4", 4, ["some or any?", "some yoki any?"], ["Write some or any.", "some yoki any ni yozing."], [
      t("a2qt-e4-q1", "There's ___ bread on the table.", ["some"], ANY, ["Positive → **some**.", "Darak gap → **some**."], "Stolda non bor."),
      t("a2qt-e4-q2", "Is there ___ cheese in the fridge?", ["any"], ANY, ["Question → **any**.", "Savol → **any**."], "Muzlatgichda pishloq bormi?"),
      t("a2qt-e4-q3", "We haven't got ___ eggs.", ["any"], ANY, ["Negative → **any**.", "Inkor → **any**."], "Bizda tuxum yoʻq."),
      t("a2qt-e4-q4", "Would you like ___ tea?", ["some"], ["Offers → *some*.", "Taklif → *some*."], ["Offer → **some**.", "Taklif → **some**."], "Choy ichasizmi?"),
      t("a2qt-e4-q5", "I need ___ flour for the cake.", ["some"], ANY, ["Positive → **some**.", "Darak gap → **some**."], "Tort uchun biroz un kerak."),
      t("a2qt-e4-q6", "Did you buy ___ juice?", ["any"], ANY, ["Question → **any**.", "Savol → **any**."], "Sharbat sotib oldingmi?"),
    ]),
    exercise("a2qt-e5", 5, ["Containers", "Idishlar"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2qt-e5-q1", "a ___ of water", ["bottle", "piece", "kilo"], ["Water comes in a bottle.", "Suv shishada boʻladi."], ["**a bottle of** water.", "**a bottle of** water."], "bir shisha suv"),
      c("a2qt-e5-q2", "a ___ of bread", ["piece", "glass", "cup"], ["Bread: a piece.", "Non: boʻlak."], ["**a piece of** bread.", "**a piece of** bread."], "bir boʻlak non"),
      c("a2qt-e5-q3", "a ___ of rice", ["kilo", "glass", "slice"], ["Rice is weighed.", "Guruch tortiladi."], ["**a kilo of** rice.", "**a kilo of** rice."], "bir kilo guruch"),
      c("a2qt-e5-q4", "a ___ of tea", ["cup", "piece", "kilo"], ["Tea: a cup.", "Choy: piyola."], ["**a cup of** tea.", "**a cup of** tea."], "bir piyola choy"),
    ]),
    exercise("a2qt-e6", 6, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one.", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing."], [
      m("a2qt-e6-q1", "How much carrots do you need?", 1, ["many"], MANY, ["*carrots* → *many*.", "*carrots* → *many*."], "Sizga nechta sabzi kerak?"),
      m("a2qt-e6-q2", "There are a little apples in the bag.", 3, ["few"], FEW, ["*apples* → *a few*.", "*apples* → *a few*."], "Sumkada bir nechta olma bor."),
      m("a2qt-e6-q3", "The rice are ready.", 2, ["is"], UNC, ["*rice* → *is*.", "*rice* → *is*."], "Guruch tayyor."),
      m("a2qt-e6-q4", "I don't have some money.", 3, ["any"], ANY, ["Negative → *any*.", "Inkor → *any*."], "Menda pul yoʻq."),
    ]),
    exercise("a2qt-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2qt-e7-q1", "Bizga nechta tuxum kerak?", ["How many eggs do we need?"], MANY, ["*How many eggs do we need?*", "*How many eggs do we need?*"], "How many eggs do we need?"),
      tl("a2qt-e7-q2", "Qancha shakar xohlaysiz?", ["How much sugar do you want?", "How much sugar would you like?"], MUCH, ["*How much sugar do you want?*", "*How much sugar do you want?*"], "How much sugar do you want?"),
      tl("a2qt-e7-q3", "Muzlatgichda sut yoʻq.", ["There isn't any milk in the fridge.", "There is no milk in the fridge.", "There's no milk in the fridge.", "There is not any milk in the fridge."], ANY, ["*There isn't any milk in the fridge.*", "*There isn't any milk in the fridge.*"], "There isn't any milk in the fridge."),
      tl("a2qt-e7-q4", "Ozgina tuz qoʻshing.", ["Add a little salt.", "Add some salt."], FEW, ["*Add a little salt.*", "*Add a little salt.*"], "Add a little salt."),
      tl("a2qt-e7-q5", "Bir shisha suv bering, iltimos.", ["A bottle of water, please.", "Can I have a bottle of water, please?", "Give me a bottle of water, please.", "Could I have a bottle of water, please?"], ["*a bottle of water*.", "*a bottle of water*."], ["*A bottle of water, please.*", "*A bottle of water, please.*"], "A bottle of water, please."),
    ]),
  ],
};
