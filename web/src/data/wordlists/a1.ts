/* A1 reference words: the core words every text may use, plus the A1 band (based on the Oxford 3000 A1 list, trimmed to what a
   10–14-year-old in Uzbekistan uses, plus a few local words). Used by levelfit.test.ts: an A1 unit may teach only these words,
   and A1 texts must be 95% made of these words and the words taught so far. Base forms only; plays/went/children are matched. */
const list = (s: string) => new Set(s.split(/\s+/).filter(Boolean));

/** Function words and the very commonest words: every level may use them freely. */
export const CORE = list(`
a an the and or but so because if when than then too also very really not no yes ok okay please thank thanks sorry hello hi bye goodbye
i you he she it we they me him her us them my your his its our their mine yours this that these those here there
what who where when why how which whose
be have do can will would shall should could may might must
in on at to from of for with about by up down out off over under into after before near next behind between round
all some any many much more most lot lots few little other another every each both one two three four five six seven eight nine ten
eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand
else as first second third last next now today tonight tomorrow yesterday always usually often sometimes never again just only still well
mr mrs ms o'clock
`);

export const A1_WORDS = list(`
ball air
name age year old young boy girl man woman person people child baby friend family mother mum father dad parent brother sister son daughter
grandmother grandma grandfather grandpa grandparent aunt uncle cousin wife husband
country city town village street road house home flat apartment room kitchen bathroom bedroom living garden door window wall floor table chair bed sofa
desk shelf lamp clock picture photo computer phone tv television radio camera bag box book pen pencil ruler paper notebook board school class
classroom teacher student lesson homework test exam subject english maths math science history geography art music sport sports pe
morning afternoon evening night day week month weekend time hour minute half quarter past
monday tuesday wednesday thursday friday saturday sunday
january february march april may june july august september october november december
spring summer autumn winter weather sun sunny rain rainy snow snowy wind windy cloud cloudy hot cold warm cool
red blue green yellow black white brown orange pink purple grey gray colour color
food breakfast lunch dinner meal bread non plov somsa rice meat chicken fish egg cheese milk tea coffee water juice apple banana orange
fruit vegetable potato tomato carrot onion salad soup cake chocolate ice cream sugar salt sweet pizza sandwich burger biscuit
shop market supermarket money price buy sell pay cheap expensive dollar sum
cat dog horse cow sheep bird animal pet rabbit mouse lion tiger elephant monkey bear
head face eye ear nose mouth hair hand arm leg foot tooth body back
key umbrella toy glasses map doctor nurse driver farmer police far cup dish brush piano university upstairs downstairs office job relax teach timetable break science history delicious tree high end guitar mountain hobby enjoy together post straight cross chemist stop bored across curly fair beard kind clever fifth concert sea invite candle date celebrate ago amazing pass practise nervous finally happen afraid plan soon beach camping future become
shirt t-shirt dress skirt trousers jeans jacket coat hat shoe shoes sock clothes
car bus train plane bike bicycle taxi metro boat ticket station airport
park cinema museum hospital bank cafe restaurant hotel library shop mosque bazaar
football basketball volleyball tennis chess game swim swimming run running dance dancing sing singing
go come get make take give see look watch hear listen speak say talk tell ask answer read write draw paint play work study learn
live like love hate want need know think understand open close start stop finish help walk drive ride fly sit stand sleep wake eat drink cook
wash clean brush wear put find lose win meet visit travel stay leave arrive call send use try carry wait sing jump climb
have got get up go to bed do homework
big small little tall short long new old good bad nice beautiful pretty ugly happy sad angry tired hungry thirsty ill sick fine well
easy difficult hard fast slow early late right wrong same different favourite favorite best great fun funny interesting boring
clean dirty full empty open closed busy free ready
thing something nothing everything someone everyone anyone place way number word sentence question letter page story film movie song
holiday birthday party present gift celebration navruz trip visit
left right straight turn corner opposite
quickly slowly well hard loud quiet
`);
