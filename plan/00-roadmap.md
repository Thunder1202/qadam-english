# Roadmap: From Idea to a Working App

> Step by step, from where we are now (curriculum + mockup) to an app you can sell.
> Each step says **what** gets done, **who** does it, and **how we know it's done**.
> Timings assume Claude does the building and writing, you make the decisions and test, and a part-time Uzbek English teacher checks content.

| Plan file | What it covers |
|---|---|
| **00-roadmap.md** (this file) | The steps |
| [01-teaching-method.md](01-teaching-method.md) | How the app teaches: words, grammar, videos, speaking, writing, motivation |
| [02-quality-rules.md](02-quality-rules.md) | Rules that stop videos being too hard and words being useless, plus the review already done |

---

## Where we are now ✅

- [x] Project brief and answers
- [x] Full curriculum, Starter → C2 (110 units)
- [x] Content map: topic, video, words, speaking and writing for every unit
- [x] Clickable mockup, published on GitHub Pages
- [x] Teaching method and quality rules (this plan)

---

## Phase 0 · Decisions (week 1)

You decide these. Everything after depends on them.

| # | Decision | My recommendation |
|---|---|---|
| 1 | Words per day | **Option A:** 25–30 words practised a day (8–10 new at A1 + reviews). See [teaching method §3](01-teaching-method.md#3-how-many-words-a-day). |
| 2 | Who checks the Uzbek and the level | A part-time **Uzbek English teacher** (a few hours a week) |
| 3 | App name | Keep “Qadam” or choose another before the bot is created |
| 4 | Who it's for first | Your friend's nephew, then 10–30 beta students |
| 5 | Budget | Hosting is ~$0–20/month at the start. AI checking costs a little per check (from Phase 5). |

**Done when:** all 5 are answered.

## Phase 1 · Quality tools and word lists (weeks 1–3)

| Step | What | Done when |
|---|---|---|
| 1.1 | **Level Checker tool.** Paste a transcript and get its speed, % of known words, and the words to pre-teach | It correctly marks the 9 videos we already moved as “too hard” for their old level |
| 1.2 | **Word lists per level**, built from Oxford 3000/5000 + NGSL, sorted by usefulness, with Uzbek meanings | A1 list ready (~900 words), each word with Uzbek + example |
| 1.3 | **Unit template**: one file format that holds a whole unit (words, video, questions, grammar, tasks) | Template filled for 1 unit and reviewed by you |
| 1.4 | **Teacher review process**: how the teacher checks Uzbek and level (a checklist + comments) | Teacher has reviewed the A1 word list |

## Phase 2 · Starter + A1 content (weeks 2–6)

| Step | What | Done when |
|---|---|---|
| 2.1 | Write all **4 Starter units** in the template | Teacher approved |
| 2.2 | Write all **20 A1 units**: words (8–10 a day), VOA video questions, grammar in Uzbek, exercises, tasks | Teacher approved, every video passes the Level Checker |
| 2.3 | **Placement test** (adaptive, 15–25 min) | 3 test runs put learners at a sensible level |
| 2.4 | **Audio** for every word and sentence | All A1 audio generated and checked |

> Content is always written **ahead** of the students. A2 is written while the nephew does A1.

## Phase 3 · Build the first real app (MVP) (weeks 3–10)

**What it is:** a Telegram bot + a Mini App (the website that opens inside Telegram) + a server and database.

| Step | What | Done when |
|---|---|---|
| 3.1 | **Telegram bot** created, Mini App opens from it, login with the Telegram account | Opening the bot shows the app with his name |
| 3.2 | **Student ↔ tracker link**: the tracker sends an invite code and the student joins | Uncle and nephew are linked |
| 3.3 | **Lesson player**: the 5 daily steps and the 7-day unit cycle | A full A1 unit can be done start to finish |
| 3.4 | **Exercises** (all types) with the forgiving answer checking | Tests pass for typos, capitals and wrong grammar |
| 3.5 | **Spaced review** for words (1-3-7-21-60 days) | Words come back on the right days |
| 3.6 | **Video player** with watch-time tracking, pop-up questions and the “too hard” button | Skipping forward doesn't count, and the tracker sees watch % |
| 3.7 | **Speaking**: voice message → bot → tracker, with checklist and ⭐ rating | Uncle receives and rates a voice message |
| 3.8 | **Reminders and reports**: daily reminder, evening report, Sunday report, missed-days alert | All 4 arrive on time for 1 week |
| 3.9 | **Unit tests and repair days** (80% gate) | Failing a test unlocks a repair day, not the next unit |

**Not in the MVP** (comes later): AI writing check, AI voice transcription, payments, A2+ content, Russian explanations.

## Phase 4 · Pilot with the nephew (weeks 10–16)

| Step | What | Done when |
|---|---|---|
| 4.1 | He uses it daily for **6 weeks** | 6 weeks done |
| 4.2 | **Weekly check** (15 min with you): what was hard, boring or broken | A fix list each week, with fixes shipped the next week |
| 4.3 | **Measure:** days studied, unit-test scores, video watch %, “too hard” presses, his 😀😐😞 ratings | A short pilot report |

**Success means:** he studies **5+ days a week**, passes units at 80%+ without too many retries, and says he likes it.

## Phase 5 · Small beta + A2 (months 4–6)

| Step | What |
|---|---|
| 5.1 | 10–30 students, including 1–2 teachers with several students each |
| 5.2 | **One tracker → many students** (needed for teachers and learning centres) |
| 5.3 | **AI writing check** (score + 2–3 corrections in Uzbek) |
| 5.4 | **AI voice summary** for the tracker (“He said 6 sentences, 2 mistakes…”) |
| 5.5 | **A2 content** (20 units), checked with the Level Checker |
| 5.6 | **Payments**: local options (Click, Payme) or Telegram's own payments. Monthly subscription. |
| 5.7 | **Privacy**: parent/guardian consent, minimal data, delete-my-data option. This matters because the users are children. |

## Phase 6 · Launch and grow (month 6+)

| Step | What |
|---|---|
| 6.1 | Public launch in Uzbekistan (Telegram channels, schools, learning centres) |
| 6.2 | **B1 → C2 content**, one level every 2–3 months, always ahead of the fastest students |
| 6.3 | **Russian explanations** (optional language setting) |
| 6.4 | Use the data to improve: replace videos many students find too hard, add practice where scores are low |
| 6.5 | Certificates, leaderboards between friends, teacher dashboard |

---

## Timeline at a glance

```
Week  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 | Month 4–6 | 6+
P0   ██
P1   ████████
P2      ███████████████
P3         ████████████████████████
P4                                 ██████████████████
P5                                                     ███████████
P6                                                                 ███→
```

## Biggest risks, and what we do about them

| Risk | What we do |
|---|---|
| Content quality (wrong Uzbek, level too hard) | Teacher review + Level Checker + “too hard” button |
| A video link disappears | Use VOA (public domain, we can host it) where possible, and save a backup choice per video |
| He loses motivation | Short lessons, streak freeze, uncle's praise, choice of videos, the pilot's weekly fixes |
| Writing 110 units takes a long time | Write one level ahead of students, never all at once |
| Children's data | Parent consent, minimal data, privacy from day one |
