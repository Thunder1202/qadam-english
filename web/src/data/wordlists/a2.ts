/* A2 reference words: the A2 band (based on the Oxford 3000 A2 list, trimmed for 10–14-year-olds). An A2 unit may teach these or A1 words;
   A2 texts must be 95% made of core + A1 + A2 words taught so far. Units 13–18 may add a few general words (design fix 3). */
const list = (s: string) => new Set(s.split(/\s+/).filter(Boolean));

export const A2_WORDS = list(`
friendly kind clever shy funny lazy polite rude honest brave quiet noisy cheerful calm serious generous selfish careful careless
city village capital population traffic building bridge tower square centre center crowded quiet modern ancient famous popular
world country continent ocean sea river lake mountain hill island desert forest beach coast valley
record highest longest biggest fastest deepest oldest
strange suddenly while during moment accident noise scared afraid surprised shocked dark light storm
recipe cook boil fry bake cut mix add pour slice bowl plate cup glass spoon fork knife pan oven fridge ingredient flour butter oil
experience ever never already yet just abroad foreign language
future robot technology machine invent invention internet online computer app screen
rule allowed forbidden must uniform polite late homework
health healthy unhealthy ill illness cold cough fever headache stomach ache medicine doctor nurse dentist advice rest exercise
job work skill dream engineer pilot driver farmer cook chef designer programmer businessman scientist vet police officer firefighter
sport team match player goal score win lose competition race prize champion coach practise practice train training quickly slowly well badly
enough too
film series cartoon comedy horror actor actress star scene ticket
bored boring excited exciting interested interesting tired tiring surprised surprising worried frightened frightening embarrassed
phone message text post photo video share download upload website password battery charge
plan holiday trip travel journey passport suitcase luggage flight hotel tour guide map souvenir
nature environment plant tree flower grass animal recycle rubbish litter pollution save planet energy climate
feeling feel angry upset proud lonely nervous glad
online order deliver delivery parcel size try return pay card
admire hero famous writer poet singer artist inventor born die life
celebrate festival tradition independence holiday guest gift fireworks
decide decision improve culture change believe hope agree disagree reason
lend borrow spend save earn cost
look for look after pick up put on take off try on turn on turn off give up find out get on

age adult teenager neighbour neighbor guest member couple partner relative
area place corner centre path station stop entrance exit floor lift stairs roof garage office factory farm
dish meal snack dessert fresh delicious tasty spicy salty sweet sour hungry
afraid worried excited calm lucky unlucky
appear disappear happen begin continue miss notice remember forget hope wish prefer plan prepare protect
arrive catch reach return pass fail repeat explain describe discuss compare choose
build break fix repair grow fall drop throw hit kick
cheap expensive free sale discount shop assistant customer receipt
quiet loud bright dark heavy light soft hard wide narrow deep high low
husband wife married single
idea fact information news story report article magazine newspaper
kind type sort part piece example difference problem solution mistake chance luck
already soon later recently once twice yet still nearly almost probably perhaps maybe certainly
somewhere anywhere everywhere nowhere outside inside abroad
through across along towards against without within
however although instead
wedding diary pack picnic tent result expect belong wild countryside field insect cash king queen discover war invitation worrying embarrassing
`);
