/* Converts units of the old app's data (app/data/b1.js or b2.js) into the website's unit shape.
     node scripts/convert-unit.cjs b1 7 8 9   → prints JSON for those units (promptUz must be added by hand) */
const fs = require("fs"), path = require("path");
const LEVELS = {}; const window = { LEVELS }; const location = { pathname: "", search: "", replace() {} }; // eslint-disable-line @typescript-eslint/no-unused-vars
window.QADAM_BUILD = 99;
const LEVEL = process.argv[2];
if (!/^b[12]$/.test(LEVEL || "")) throw new Error("usage: convert-unit.cjs b1|b2 <unit numbers>");
eval(fs.readFileSync(path.join(__dirname, `../../app/data/${LEVEL}.js`), "utf8"));
const L = Object.values(window.LEVELS)[0];
const BBC_PAGE = "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_";
const BBC_MP3 = "https://downloads.bbc.co.uk/learningenglish/features/6min/";
function convert(n) {
  const u = L.units[n - 1];
  return {
    n, title: u.t, open: true,
    words: u.w.map(([en, uz, ex]) => ({ en, uz, ex })),
    listen: {
      title: u.v.title, page: BBC_PAGE + u.v.ep, mp3: BBC_MP3 + u.v.mp3,
      questions: u.v.q.map(([q, options]) => ({ q, options })),
      words: (u.v.vw || []).map(([en, uz]) => ({ en, uz })),
    },
    writing: { type: u.wr.type, prompt: u.wr.p, promptUz: "" },
  };
}
console.log(JSON.stringify(process.argv.slice(3).map(Number).map(convert), null, 1));
