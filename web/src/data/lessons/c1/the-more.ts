import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 9 · The more …, the more …; strong and weak comparison: far / considerably / a great deal / slightly / by far / nowhere near / not nearly as / twice as … as / three times more. */

const MORE: Pair = ["*The + comparative …, the + comparative …*: *The more you earn, **the more** you spend.*", "*The + qiyosiy …, the + qiyosiy …*: *The more you earn, the more you spend.*"];
const MOD: Pair = ["Big difference: *far, much, considerably, a great deal* + comparative. Small: *slightly, a bit, marginally*.", "Katta farq: *far, much, considerably, a great deal* + qiyosiy. Kichik: *slightly, a bit, marginally*."];
const BYFAR: Pair = ["*by far* + superlative: *by far the richest*.", "*by far* + orttirma: *by far the richest*."];
const TIMES: Pair = ["*twice / three times as* + adjective + *as*: *twice **as** rich **as***.", "*twice / three times as* + sifat + *as*: *twice as rich as*."];
const NEAR: Pair = ["*nowhere near as / not nearly as* + adjective + *as* = much less: *nowhere near as equal as*.", "*nowhere near as / not nearly as* + sifat + *as* = ancha kamroq."];

export const lesson: Lesson = {
  id: "c1-the-more",
  n: 9,
  title: ["The more …, the more …", "Qanchalik …, shunchalik …"],
  summary: [
    "Describe how two things change together and compare precisely: ***The more** unequal a society is, **the worse** its health problems. Norway is **twice as** rich **as** Portugal, but life expectancy is **only slightly** higher.*",
    "Ikki narsa qanday birga oʻzgarishini tasvirlang va aniq solishtiring: *The more unequal a society is, the worse its health problems.*",
  ],
  glossary: { inequality: "tengsizlik", scarcity: "tanqislik", "life expectancy": "oʻrtacha umr koʻrish davomiyligi", considerably: "sezilarli darajada", proportion: "ulush" },
  sections: [
    sec("what",
      p("Use **the + comparative …, the + comparative …** to show that one change causes another. Use **modifiers** (*far, slightly, twice as*) to say *how big* a difference is – this makes economic writing exact.",
        "Bir oʻzgarish boshqasiga sabab boʻlishini koʻrsatish uchun **the + qiyosiy …, the + qiyosiy …**. Farq *qanchalik katta* ekanini aytish uchun **kuchaytiruvchi soʻzlar** (*far, slightly, twice as*) – bu iqtisodiy matnni aniq qiladi."),
      ex("**The bigger** the gap between rich and poor, **the lower** the level of trust.", "Boy va kambagʻal oʻrtasidagi farq qanchalik katta boʻlsa, ishonch darajasi shunchalik past boʻladi.", ["Two comparatives, both with *the*.", "Ikkita qiyosiy, ikkalasi *the* bilan."])),
    sec("built",
      formula(["Patterns", "Qoliplar"], [
        { form: "+", formula: "The + comparative + subject + verb, the + comparative + subject + verb", example: "**The harder** you work, **the more** you learn.", uz: "Qancha koʻp ishlasang, shuncha koʻp oʻrganasan." },
        { form: "+", formula: "The more / less + noun …, the more / less …", example: "**The more** money people have, **the less** they save.", uz: "Odamlarda pul qancha koʻp boʻlsa, ular shuncha kam jamgʻaradi." },
        { form: "+", formula: "far / considerably / slightly + comparative", example: "Prices are **considerably higher** this year.", uz: "Bu yil narxlar sezilarli darajada yuqori." },
        { form: "+", formula: "twice / three times as + adj + as", example: "The USA is **twice as unequal as** Japan.", uz: "AQShdagi tengsizlik Yaponiyadagidan ikki baravar katta." }])),
    sec("forms",
      table(["How big is the difference?", "Farq qanchalik katta?"], ["Size", "Words", "Example"], [
        ["huge", "far, much, a great deal, considerably", "Life is far harder for the poor."],
        ["small", "slightly, a little, marginally", "Wages are slightly higher than last year."],
        ["the top", "by far the …, easily the …", "It is by far the richest region."],
        ["much less", "nowhere near as … as, not nearly as … as", "We are nowhere near as equal as Sweden."],
        ["exact", "twice / three times as … as, half as … as", "Rents are three times as high as in 2010."]])),
    sec("more",
      p("You can shorten both halves when the meaning is clear: ***The sooner, the better.** **The bigger, the better.*** In longer sentences *be* is often left out: *The more equal the society, the healthier the people.*",
        "Maʼno aniq boʻlsa, ikkala qismni qisqartirish mumkin: *The sooner, the better.* Uzun gaplarda *be* koʻpincha tushib qoladi: *The more equal the society, the healthier the people.*"),
      tip("Don't use *very* with comparatives: *much better*, not *very better*.", "Qiyosiy daraja bilan *very* ishlatilmaydi: *much better*, *very better* emas.")),
    sec("exceptions",
      warn("Both halves need *the*: *The more you read, **the** more you know*, not *The more you read, more you know*.", "Ikkala qismda *the* kerak."),
      p("Keep the normal word order after the comparative: *The older **I get**, the more I understand*, not *The older get I*.", "Qiyosiydan keyin oddiy soʻz tartibi: *The older I get, the more I understand*.")),
    sec("use",
      table(["Inequality in numbers", "Raqamlardagi tengsizlik"], ["Idea", "Sentence"], [
        ["a correlation", "The more unequal a country is, the higher its rates of mental illness."],
        ["wealth", "Norway is roughly twice as rich as Portugal on average."],
        ["a surprise", "Yet life expectancy is not much higher in the richer country."],
        ["trust", "In unequal societies, people are nowhere near as likely to trust each other."]])),
    sec("signals",
      words(["inequality", "tengsizlik"], ["The more …, the more …", "qanchalik …, shunchalik …"], ["considerably", "sezilarli darajada"], ["scarcity", "tanqislik"], ["resources", "resurslar"], ["nowhere near as … as", "… ga yaqin ham emas"])),
    sec("uzbek",
      diff(["Uzbek: *qanchalik …sa, shunchalik …*: *Qancha koʻp oʻqisang, shuncha koʻp bilasan.*", "English: *The more you read, the more you know.*", "Uzbek *ikki baravar boy* = English *twice as rich (as)*."],
        ["Oʻzbekcha: *qanchalik …sa, shunchalik …*", "Inglizcha: *The more you read, the more you know.*", "*ikki baravar boy* = *twice as rich (as)*."])),
    sec("mistakes",
      mistake("The more you earn, more you spend.", "The more you earn, **the** more you spend.", MORE),
      mistake("Prices are very higher this year.", "Prices are **much** higher this year.", MOD),
      mistake("Norway is twice richer as Portugal.", "Norway is **twice as rich as** Portugal.", TIMES)),
    sec("summary",
      rule("The + comparative …, the + comparative … Big difference: far / much / considerably. Small: slightly. by far + superlative. twice as … as. nowhere near as … as.",
        "The + qiyosiy …, the + qiyosiy … Katta farq: far / much / considerably. Kichik: slightly. by far + orttirma. twice as … as. nowhere near as … as.")),
  ],
  exercises: [
    exercise("c1tm-e1", 1, ["Complete the comparison", "Taqqoslashni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1tm-e1-q1", "The more you earn, ___ more you spend.", ["the"], MORE, ["Both halves need **the**.", "Ikkala qismda **the**."], "Qancha koʻp topsang, shuncha koʻp sarflaysan."),
      t("c1tm-e1-q2", "The ___ the gap between rich and poor, the lower the trust. (big)", ["bigger"], MORE, ["**bigger**.", "**bigger**."], "Boy va kambagʻal oʻrtasidagi farq qancha katta boʻlsa, ishonch shuncha past."),
      t("c1tm-e1-q3", "Norway is twice ___ rich as Portugal.", ["as"], TIMES, ["*twice **as** rich as*.", "*twice as rich as*."], "Norvegiya Portugaliyadan ikki baravar boy."),
      t("c1tm-e1-q4", "This is ___ far the most unequal region in the country.", ["by"], BYFAR, ["**by** far the most.", "**by** far the most."], "Bu mamlakatdagi eng tengsiz hudud."),
      t("c1tm-e1-q5", "We are nowhere ___ as equal as Sweden.", ["near"], NEAR, ["*nowhere **near***.", "*nowhere near*."], "Biz Shvetsiyaga tenglik jihatidan yaqin ham emasmiz."),
      t("c1tm-e1-q6", "Wages are ___ higher than last year – only by 1%. (small difference)", ["slightly", "marginally", "a little", "a bit"], MOD, ["Small → **slightly**.", "Kichik → **slightly**."], "Maoshlar oʻtgan yilgidan biroz yuqori – atigi 1%."),
      t("c1tm-e1-q7", "The sooner, the ___ . (good)", ["better"], MORE, ["*The sooner, the **better***.", "*The sooner, the better*."], "Qanchalik tez boʻlsa, shunchalik yaxshi."),
      t("c1tm-e1-q8", "Rents are three times as high ___ they were in 2010.", ["as"], TIMES, ["*as high **as***.", "*as high as*."], "Ijara narxlari 2010-yildagidan uch baravar yuqori."),
    ]),
    exercise("c1tm-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1tm-e2-q1", "The older I get, ___ I understand my parents.", ["the more", "more", "the most"], MORE, ["**the more**.", "**the more**."], "Yoshim oshgani sari ota-onamni shuncha koʻp tushunaman."),
      c("c1tm-e2-q2", "Life in the city is ___ more expensive than in the village.", ["considerably", "very", "too"], MOD, ["**considerably** more.", "**considerably** more."], "Shaharda hayot qishloqdagidan ancha qimmat."),
      c("c1tm-e2-q3", "It's ___ the best economics book I've read.", ["by far", "far more", "very"], BYFAR, ["*by far* + superlative.", "*by far* + orttirma."], "Bu men oʻqigan eng yaxshi iqtisod kitobi."),
      c("c1tm-e2-q4", "The poor are ___ as likely to own a home as the rich.", ["not nearly", "not near", "nowhere"], NEAR, ["**not nearly** as … as.", "**not nearly** as … as."], "Kambagʻallarning uy-joyga ega boʻlish ehtimoli boylarnikidan ancha past."),
      c("c1tm-e2-q5", "The ___ resources there are, the higher the prices.", ["fewer", "few", "fewest"], MORE, ["**fewer** (countable).", "**fewer** (sanaladigan)."], "Resurslar qancha kam boʻlsa, narxlar shuncha yuqori."),
      c("c1tm-e2-q6", "In equal countries, the top 20% are about four times ___ the bottom 20%.", ["as rich as", "richer as", "as richer than"], TIMES, ["**as rich as**.", "**as rich as**."], "Teng mamlakatlarda yuqori 20% quyi 20% dan taxminan toʻrt baravar boy."),
      c("c1tm-e2-q7", "The ___ equal the society, the healthier the people.", ["more", "most", "much"], MORE, ["*The **more** equal…*", "*The more equal…*"], "Jamiyat qanchalik teng boʻlsa, odamlar shunchalik sogʻlom."),
      c("c1tm-e2-q8", "This year's results are ___ better than last year's.", ["far", "very", "by far"], MOD, ["**far** better.", "**far** better."], "Bu yilgi natijalar oʻtgan yilgidan ancha yaxshi."),
    ]),
    exercise("c1tm-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1tm-e3-q1", "Prices are very higher this year.", 2, ["much", "far", "considerably"], MOD, ["*much higher*.", "*much higher*."], "Bu yil narxlar ancha yuqori."),
      m("c1tm-e3-q2", "The more you practise, the best you become.", 5, ["better"], MORE, ["Comparative → *better*.", "Qiyosiy → *better*."], "Qancha koʻp mashq qilsang, shuncha yaxshi boʻlasan."),
      m("c1tm-e3-q3", "It is by far the richer country in the region.", 5, ["richest"], BYFAR, ["*by far the richest*.", "*by far the richest*."], "Bu mintaqadagi eng boy mamlakat."),
      m("c1tm-e3-q4", "Our town is twice as big than yours.", 6, ["as"], TIMES, ["*as big as*.", "*as big as*."], "Bizning shaharcha siznikidan ikki baravar katta."),
      m("c1tm-e3-q5", "We are nowhere near as rich than our neighbours.", 6, ["as"], NEAR, ["*as rich as*.", "*as rich as*."], "Biz qoʻshnilarimizchalik boy emasmiz."),
      m("c1tm-e3-q6", "The less people trust each other, the most problems they have.", 7, ["more"], MORE, ["*the more problems*.", "*the more problems*."], "Odamlar bir-biriga qancha kam ishonsa, muammolari shuncha koʻp."),
      rw("c1tm-e3-q7", "The more unequal a country is, the higher its crime rate.", true, MORE, ["Right!", "Toʻgʻri!"], "Mamlakat qanchalik tengsiz boʻlsa, jinoyatchilik shunchalik yuqori."),
      rw("c1tm-e3-q8", "The more you read, more you know.", false, MORE, ["*The more you read, the more you know.*", "*The more you read, the more you know.*"], "Qancha koʻp oʻqisang, shuncha koʻp bilasan."),
    ]),
    exercise("c1tm-e4", 4, ["Rewrite the idea", "Fikrni qayta yozing"], ["Use the words given.", "Berilgan soʻzlardan foydalaning."], [
      f("c1tm-e4-q1", "If you study harder, you will learn more. (The harder …)", ["The harder you study, the more you learn.", "The harder you study, the more you will learn."], MORE, ["*The harder you study, the more you learn.*", "*The harder you study, the more you learn.*"], "Qancha qattiq oʻqisang, shuncha koʻp oʻrganasan."),
      f("c1tm-e4-q2", "Japan is much more equal than the USA. (The USA … nowhere near …)", ["The USA is nowhere near as equal as Japan."], NEAR, ["*The USA is nowhere near as equal as Japan.*", "*The USA is nowhere near as equal as Japan.*"], "AQSh tenglik boʻyicha Yaponiyaga yaqin ham emas."),
      f("c1tm-e4-q3", "Rents in Tashkent are 3x rents in my town. (three times as … as)", ["Rents in Tashkent are three times as high as in my town.", "Rents in Tashkent are three times as high as rents in my town.", "Rents in Tashkent are three times as expensive as in my town."], TIMES, ["*Rents in Tashkent are three times as high as in my town.*", "*Rents in Tashkent are three times as high as in my town.*"], "Toshkentda ijara mening shaharchamdagidan uch baravar qimmat."),
      f("c1tm-e4-q4", "No other city in the country is as rich as this one. (by far)", ["This is by far the richest city in the country.", "This city is by far the richest in the country.", "It is by far the richest city in the country."], BYFAR, ["*This is by far the richest city in the country.*", "*This is by far the richest city in the country.*"], "Bu mamlakatdagi eng boy shahar."),
      o("c1tm-e4-q5", ["The more", "the less", "people earn,", "they save"], ["The more people earn, the less they save."], MORE, ["*The more people earn, the less they save.*", "*The more people earn, the less they save.*"], "Odamlar qancha koʻp topsa, shuncha kam jamgʻaradi."),
      o("c1tm-e4-q6", ["Life expectancy", "only slightly", "is", "higher in rich countries"], ["Life expectancy is only slightly higher in rich countries."], MOD, ["*Life expectancy is only slightly higher in rich countries.*", "*Life expectancy is only slightly higher in rich countries.*"], "Boy mamlakatlarda umr koʻrish davomiyligi atigi biroz yuqori."),
    ]),
    exercise("c1tm-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1tm-e5-q1", "Qancha koʻp topsang, shuncha koʻp sarflaysan.", ["The more you earn, the more you spend."], MORE, ["*The more you earn, the more you spend.*", "*The more you earn, the more you spend.*"], "The more you earn, the more you spend."),
      tl("c1tm-e5-q2", "Qancha tez boʻlsa, shuncha yaxshi.", ["The sooner, the better.", "The faster, the better."], MORE, ["*The sooner, the better.*", "*The sooner, the better.*"], "The sooner, the better."),
      tl("c1tm-e5-q3", "Norvegiya Portugaliyadan ikki baravar boy.", ["Norway is twice as rich as Portugal."], TIMES, ["*Norway is twice as rich as Portugal.*", "*Norway is twice as rich as Portugal.*"], "Norway is twice as rich as Portugal."),
      tl("c1tm-e5-q4", "Bu yil narxlar sezilarli darajada yuqori.", ["Prices are considerably higher this year.", "This year prices are considerably higher.", "Prices are much higher this year.", "Prices are significantly higher this year."], MOD, ["*Prices are considerably higher this year.*", "*Prices are considerably higher this year.*"], "Prices are considerably higher this year."),
      tl("c1tm-e5-q5", "Jamiyat qanchalik teng boʻlsa, odamlar shunchalik baxtli.", ["The more equal the society, the happier the people.", "The more equal a society is, the happier its people are.", "The more equal the society is, the happier the people are.", "The more equal a society is, the happier people are."], MORE, ["*The more equal the society, the happier the people.*", "*The more equal the society, the happier the people.*"], "The more equal the society, the happier the people."),
      tl("c1tm-e5-q6", "Bu mamlakatdagi eng boy shahar.", ["This is by far the richest city in the country.", "This is the richest city in the country.", "It is the richest city in the country.", "It is by far the richest city in the country."], BYFAR, ["*This is by far the richest city in the country.*", "*This is by far the richest city in the country.*"], "This is by far the richest city in the country."),
      tl("c1tm-e5-q7", "Biz Shvetsiyachalik teng emasmiz, unga yaqin ham emasmiz.", ["We are nowhere near as equal as Sweden.", "We're nowhere near as equal as Sweden.", "We are not nearly as equal as Sweden."], NEAR, ["*We are nowhere near as equal as Sweden.*", "*We are nowhere near as equal as Sweden.*"], "We are nowhere near as equal as Sweden."),
      tl("c1tm-e5-q8", "Maoshlar oʻtgan yilgidan biroz yuqori.", ["Wages are slightly higher than last year.", "Salaries are slightly higher than last year.", "Wages are a little higher than last year.", "Wages are slightly higher than last year's."], MOD, ["*Wages are slightly higher than last year.*", "*Wages are slightly higher than last year.*"], "Wages are slightly higher than last year."),
      tl("c1tm-e5-q9", "Resurslar qancha kam boʻlsa, narxlar shuncha yuqori.", ["The fewer resources there are, the higher the prices.", "The fewer resources there are, the higher prices are.", "The scarcer the resources, the higher the prices.", "The fewer the resources, the higher the prices."], MORE, ["*The fewer resources there are, the higher the prices.*", "*The fewer resources there are, the higher the prices.*"], "The fewer resources there are, the higher the prices."),
      tl("c1tm-e5-q10", "Yoshim oshgani sari ota-onamni koʻproq tushunaman.", ["The older I get, the more I understand my parents.", "The older I become, the more I understand my parents."], MORE, ["*The older I get, the more I understand my parents.*", "*The older I get, the more I understand my parents.*"], "The older I get, the more I understand my parents."),
    ]),
  ],
};
