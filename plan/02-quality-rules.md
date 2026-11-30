# Quality Rules for Videos and Words

> You noticed some videos are too hard for their level and some words aren't useful. These rules turn “it feels too hard” into a check anyone can repeat. Every video and every word must pass before it goes into a lesson.

---

## 1. Video rules

### The numbers per level

| Level | Max length | Speech speed (words per minute)* | Known words in the video | Subtitles | Typical source |
|---|---|---|---|---|---|
| Starter | 3 min | ≤ 90 | 95%+ | ON | songs, VOA Lesson 1 |
| A1 | 4 min | ≤ 110 | 95%+ | ON | VOA Let's Learn English |
| A2 | 6 min | ≤ 130 | 95%+ | ON | VOA, LearnEnglish Teens |
| B1 | 7 min | ≤ 150 | 95%+ | ON | BBC 6 Minute English, LearnEnglish Teens |
| B2 | 12 min | ≤ 170 | 95%+ | optional | TED-Ed, short TED talks |
| C1 | 20 min | natural | 95%+ | OFF by default | TED, Kurzgesagt, CrashCourse |
| C2 | any | natural | 98% | OFF | lectures, debates |

\* The speed limits are our working targets, not research figures. Normal native conversation is about 150–180 words per minute. **“Known words”** means words from his level's list and below. Research on listening suggests learners need about 95% of the words to understand well.

### How to check a video (the Level Checker)

We build a small tool (roadmap Phase 1). You paste the video's transcript and its length, and it reports:

```
Video: TED-Ed "How false news can spread" (3:42)
Speed:        162 words/min       → B2 ✅   B1 ❌ (limit 150)
Known words:  B1 list 91%         → B1 ❌   B2 list 96% → B2 ✅
Unknown words to pre-teach: circular, attribute, verify, outlet, credible
Result: use at B2, not B1
```

Then a person checks the things a tool can't:

- [ ] **Safe** for ages 10+ (no bad language, violence or adult themes)
- [ ] **Clear speech:** no strong background music, no heavy accent at A1–B1
- [ ] **Pictures help:** at A1–A2, what you see explains what you hear
- [ ] **Can be embedded** (some YouTube channels block this), or we're allowed to host it (VOA)
- [ ] **Still online**, and the link is saved together with a backup choice
- [ ] **Interesting** for a 10–16-year-old

### The “too hard” signal from students

- After each video he taps **😀 easy / 😐 OK / 😵 too hard**.
- If **30%+** of students press 😵 on a video, or its question score is under 60%, the video is flagged for review and moved up a level or replaced.

## 2. Word rules

### Which words get taught

A word goes into a level's **active list** (taught, practised, reviewed) only if it passes all 3 checks:

1. **Common:** it's in the **Oxford 3000/5000** at this level or the level below, or in the **NGSL**. The NGSL is 2,800 words that cover about 92% of everyday English.
2. **Useful now:** he will use or meet it in the next month: in this unit's video or text, in his speaking or writing, or in daily life.
3. **Clear:** at A1–A2 it must be concrete. He can see it, do it, or use it about himself (*kitchen, get up, hungry*), not abstract.

**Not taught as active words:**
- Words that appear only once in one video (*rodeo clown, pilota, myelin*). These become **passive glossary words**: tap to see the Uzbek meaning.
- Rare idioms before B2 (*a blessing in disguise* belongs at C2, not A2).
- Names and places (*Penelope, Chesapeake Bay*).
- Words a 12-year-old would never say, even in Uzbek (*mortgage, pension* before B2).

### How each word is written

| Part | Rule | Example |
|---|---|---|
| English | The base form, plus the irregular forms | **go** (went, gone) |
| Uzbek | Latin script with proper **oʻ gʻ ʼ**, plain everyday Uzbek, **one** main meaning | *bormoq* |
| Example sentence | Short, at his level, about his life or Uzbekistan | *I go to school at 8.* |
| Audio | Recorded or high-quality text-to-speech | 🔊 |
| Picture | A1–A2 concrete words | 🖼 |
| Checked by | A native Uzbek speaker who teaches English | ✔ |

## 3. Review of the current content map

I reviewed the content map against these rules. Changes made:

### Videos that were too hard: moved or replaced

| Unit | Was | Problem | Now |
|---|---|---|---|
| B1-7 Our Planet | Kurzgesagt “Plastic Pollution” | Very fast narration, dense science words | 🎯 BBC 6 Minute English episode on plastic. Kurzgesagt → C1 level |
| B1-9 Mysteries | TED-Ed “Prisoner hat riddle” | Hard logic + fast narration | 🎯 LearnEnglish Teens mystery story. Riddle → B2-4 extra |
| B1-11 Healthy Mind | TED-Ed “What would happen if you didn't sleep?” | Science vocabulary above B1 | 🎯 BBC 6 Minute English episode on sleep |
| B1-12 The News | TED-Ed “How false news can spread” | ~B2 speed and words | 🎯 BBC Learning English “fake news” episode. TED-Ed → B2-7 extra |
| B1-14 Learning | TED-Ed “Benefits of a bilingual brain” | Brain-science words, fast | 🎯 BBC 6 Minute English on learning languages. TED-Ed → B2-8 extra |
| B2-2 Regrets | TED: Kathryn Schulz (17 min, abstract) | Too long and abstract for B2 | 🎯 BBC 6 Minute English on regret. Schulz → C1-3 extra |
| B2-3 Roads Not Taken | TED: Barry Schwartz (20 min) | Too long, fast, many references | 🎯 a short video on choices. Schwartz → C1-5 extra |
| B2-17 Education | TED: Ken Robinson (19 min) | Fast British humour, long | 🎯 BBC 6 Minute English on education. Robinson → C1-11 extra |
| B2-15 Health Myths | TED: Kelly McGonigal (14 min) | Long for B2 | Kept, but watched in 2 parts on 2 days |

### Words that weren't useful enough: replaced

| Unit | Was | Why | Now |
|---|---|---|---|
| A1-11 | cash | A2 word, not daily for a 12-year-old | **street** |
| A1-17 | festival | A2, too specific | **at home** |
| A2-2 | ancient | B1 word | **beautiful** |
| A2-12 | audience | B1 word | **scary** |
| B1-5 | dilemma | B2/C1 word | **choice** |
| B1-18 | hospitality | B2 word | **traditional** |
| B2-2 | hindsight | rare (C1) | **decision** |
| C1-2 | grit | appears in the talk, but rare elsewhere | **determination** (grit → glossary) |
| C2-1 | neologism | rare outside linguistics | **term** |
| C2-6 | deadpan | rare | **pun** |
| C2-9 | utilitarian | rare outside philosophy | **principle** |

> The A1 videos (VOA) all pass: they were made for beginners. The A2 videos marked 🔎 still need someone to watch and check them before use.

## Sources

- ~95% known words needed for listening: [Cambridge (van Zeeland & Schmitt replication)](https://www.cambridge.org/core/journals/language-teaching/article/how-much-vocabulary-is-needed-to-use-english-replication-of-van-zeeland-schmitt-2012-nation-2006-and-cobb-2007/1D217A56A2E0056E67802A6A8360FDDE)
- NGSL, 2,800 words covering ~92% of everyday English: [newgeneralservicelist.com](https://www.newgeneralservicelist.com/new-general-service-list)
- Oxford 3000/5000 by CEFR level: [oxfordlearnersdictionaries.com](https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)
