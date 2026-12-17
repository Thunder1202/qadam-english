# Plan: Qadam as a real website, a new look, and deep grammar

> Written 17 Dec 2026, from the voice call. **Planning only: nothing is built yet.**
> Parts marked **(my proposal)** are Claude's suggestions, not decisions you made. Change anything.

## ✅ Decisions (17 Dec 2026)
- **"Uncle" is now called "Supervisor" (Uzbek: "Nazoratchi")** everywhere in the new website.
- **Rebuild with a framework, in a new folder: `web/`.** The old app in `app/` stays exactly as it is and keeps working. Nothing is deleted.
- **Finish the full demo first.** The new website is built with sample data so you can check every screen. Real sign-in, saving to the server and the bot link come after you've checked it.
- **Hosting: Vercel** (your free account) instead of GitHub Pages / Neon for the website.
- **Framework (my call):** Next.js with TypeScript. It's made by the company behind Vercel, so it fits there best. The design follows the mockup (`mockup/website-v2/`).
- **Database later (my call):** keep the Neon Postgres database the bot already uses. Vercel connects to Neon directly, so the bot and the website share one place for results. Whether the bot also moves to Vercel is decided later.
- **Quality bar for every lesson:** each new lesson must be as clear as the Past Simple sample (`plan/samples/b1-05-past-simple.md`). You could read and understand all of it, and the Uzbek is clear. That sample is the model for the other 35.
- **A special "Irregular verbs" page (V1 · V2 · V3):**
  - the full list with Uzbek, grouped (cut-cut-cut, buy-bought-bought, go-went-gone…)
  - search in English or Uzbek
  - a cards mode and a drill
  - progress the Supervisor can see
- Still open: question 1 (only the nephews, or other students too?) and question 4 (who checks the Uzbek).

| Part | What | Order |
|---|---|---|
| A | Turn the app into a proper website, with a new design | 1st |
| B | Deep, teacher-style grammar lessons and many more question types | 2nd |
| C | New levels: A1, A2, C1, C2, pre-IELTS, IELTS | 3rd (planned separately later) |

Why this order **(my proposal)**: the new design is made for a big screen, so it's easiest to do it together with the website change. The deeper grammar lessons need new page sections, and they should be built inside the new design, not the old one. New levels come last because they are mostly new content, and the website must be ready to hold them.

---

## Why we're doing this (your words)

- The app "looks really ordinary". It should look much better.
- It feels like a small Telegram mini app. With more levels (A1–C2, IELTS) there will be a lot of material, and a phone-sized screen will feel too cramped.
- Some iPhones can't open the mini app.
- The grammar is "very weak": too little explanation, not clear, and not explained enough for Uzbek students. A lesson should feel like a **real, big topic**.

---

## Part A · Website and new design

### What is true today
- The app **is already a website** (GitHub Pages), but every page sits in a column about **620px wide**. That's why it looks like a phone app even on a laptop.
- Results reach the uncle **automatically only inside Telegram**. In a normal browser the student must share them by hand.
- Progress is saved **only on that device** (plus Telegram's storage). On a new phone or computer the student starts from zero.
- The bot already runs on Neon as a web service with a database, so it can also receive results from the website.

### What we want
1. **A real website layout.** It should be wide and comfortable on a laptop and still work well on a phone:
   - Laptop: a sidebar with levels and units on the left, and the lesson in the middle.
   - Phone: a menu at the bottom.
2. **A new visual design.** Today it looks plain and boring, and that's part of why students don't want to use it. It should look premium and distinctive, not like a template. Take layout ideas from Grammar Desk: a side menu of lesson steps, wide readable pages, clear tables (see Part B). **(my proposal)** Keep the Uzbek feel (lapis blue, turquoise, saffron) but with a bolder layout, bigger headings, real illustrations or patterns, and clear progress visuals.
3. **Sign in with the student's code.** Each student already has a code. They enter it once, and the site remembers them.
4. **Progress saved on the server**, so it follows the student to any phone or computer.
5. **Results go straight to the bot**, then to the uncle (and to you, if copies are on). This works from Safari, Chrome, or anywhere else, with no Telegram needed.
6. **Room to grow.** The menu and pages are built for many levels (A1 → C2, pre-IELTS, IELTS), not just B1 and B2.
7. **Keep what already works:** strict pass marks, units opening one by one, review tests, the anti-AI writing checks, view mode for the uncle, and Uzbek everywhere.

### How students and the uncle are connected

**Today (Telegram only)**
- The bot has secret codes in `bot/.env`: one **uncle code**, one **owner code**, and up to 4 **student codes**.
- Each person sends their code to the bot once. The bot then knows their Telegram account and their role.
- A student opens the app from the bot's button. When they finish a step, the app hands the result to Telegram, Telegram passes it to the bot, and the bot messages the uncle (plus you, if copies are on).
- The uncle's dashboard is a link with the data packed inside it.
- **Weak spots:** outside Telegram, nothing reaches the uncle. Progress lives on the student's phone, so clearing it or changing phones resets it.

**Planned (website + the same bot)** **(my proposal)**
1. **One place for all results:** the database the bot already has on Neon. It gets tables for students, results, and every try.
2. **Students sign in on the website with their own student code** (the same codes as today). The site remembers them, and it works in Safari, Chrome, or the Telegram button.
3. **Every finished step and every practice try is sent from the website to the bot's server**, through a new "save result" address, and saved under that student.
4. **The bot keeps messaging the uncle in Telegram, as today:** "Aziz finished Unit 5 Grammar: 82% first try, 2 answers shown…". Nothing changes for him there.
5. **The uncle has his own page on the website.** He signs in with his **uncle code** and sees all his students, read live from the database: scores, first and second tries, weak spots, writing tasks. It's the same idea as "Uncle's view" in the mockup.
6. **Who belongs to whom:** in the database, each student is linked to a **group** (today: one group, the uncle plus up to 4 nephews). That link is what tells the uncle's page which students to show.
7. **Hard to cheat:** progress and first tries live on the server, not in the browser, so clearing the browser or switching phones changes nothing. A student only ever sees their own data.
8. **Codes stay secret:** they live in the bot's private settings, never in GitHub or in the website's code.

If Qadam later opens to other families or classes, each new teacher or parent just gets their own group and code (see open question 1).

### Uncle's view: what he sees for every step (your words)
The uncle should be able to see **how** each score was made, not just the score. That way he knows it wasn't pasted, wasn't written by AI, and nobody cheated. Much of this is **already recorded by the app today** and sent to him in the Telegram message (marked ✔ below). The website shows it on his page, step by step, for each unit.

**For every step:** the date and time, the **time spent**, and the **number of sittings** (e.g. "3 sittings, 42 min in total").

**🃏 Words**
- Score, and **on which try** it was passed (✔ the try count exists today), plus the score of every try (e.g. "1st: 7/10 · 2nd: 9/10 ✅").
- The words the student got wrong.
- **New task: "Make your own sentence" (your idea).** After the words quiz, the student writes **one sentence of their own** with some of the unit's words, to show they understand how each word works. **(my proposal)** 5 words per unit, picked by the app.
  - **The app checks the easy things:** the word is really used (any form: *visit / visited / visiting*), the sentence is long enough, it isn't copied from the examples, and it can't be pasted. The same typing checks as Writing apply.
  - **The uncle checks the meaning:** the sentences appear on his page with ✅ / ❌ buttons and an optional short comment. The student sees his reply in the app.
  - This doesn't block the next step, so a student never waits for the uncle.

**📐 Grammar**
- The first-try % (the score that counts), and **which round** passed it.
- Right on the 1st try / right on the 2nd try / answer shown (see "Two tries before the answer").
- The questions that needed help, with **what the student typed** each time.

**🎧 Listening**
- **How much was really listened to** in the app (✔ today: % listened, and skipping ahead doesn't count).
- **(my proposal)** How many times it was played, the time spent compared with the length of the audio, and whether the student tried to skip ahead.
- The question score and on which try (✔ the try count exists today).
- A warning if the audio was "watched on BBC" outside the app, because that can't be tracked (✔ today).

**✍️ Writing**
- Passed or not, the word count, and the unit words used (✔ today).
- **Time spent actively typing** and the number of sittings.
- **Typing checks** (✔ all recorded today): keys pressed, corrections (backspace), **paste blocked ×N**, **a big piece of text appeared at once** (up to N letters), **left the app ×N** while writing, and **typing speed** (words per minute; very fast is flagged). It also flags **almost no corrections** in a long text.
- A **verdict**: "✅ Looks like his own typing" or "⚠️ Please check: …" (✔ today).
- The full text, with the unit words highlighted.
- **(my proposal)** A **typing replay**: the uncle presses play and watches the text being typed as it happened, with pauses and corrections. Real typing looks very different from a pasted or copied text, so this is strong proof.

**How it looks (my proposal)**
- A table: one row per unit and one column per step. Each cell shows the score, a small "try 2" tag, and a ⚠️ if something needs checking.
- Click a cell to see the full details above.
- A **"Needs checking"** list at the top collects every ⚠️ from all students, and the uncle can tick "Checked, OK".
- The Telegram message stays short and links to the right place on his page.

### Ways to build it

| | Approach | Good | Bad |
|---|---|---|---|
| **1** | **Keep the current plain-JavaScript site, but split it into tidy files. Make the layout responsive. Add code sign-in, and add a small "save results" door on the Neon bot.** | No rewrite. All the iPhone fixes stay. It's still free to host on GitHub Pages. The Telegram mini app keeps working (it's the same site). | `index.html` is already about 96 KB, so it has to be split carefully. |
| 2 | Rebuild from scratch with a modern framework (for example React). | Easiest to grow to a very big site with many levels. | It's a full rewrite. The iPhone fixes and all the tests must be redone. It takes weeks longer before anything better appears. |
| 3 | Only make the layout wider, and keep sending results through Telegram. | Fastest. | It doesn't fix the real problems: results outside Telegram and progress on a new device. |

**(my proposal) Approach 1.** It gives you the website and the new look soonest, without throwing away work that already works. If the site later grows past what plain JavaScript handles well, we can move to approach 2 then.

### How we'll do the design
1. Show you **2–3 different looks as clickable mockups** in the browser: home, a unit, and a grammar lesson, each on a laptop and on a phone.
2. You pick one (or mix them).
3. Build it, then test on a laptop, an iPhone-size screen, and Telegram.

---

## Part B · Deep grammar lessons

### What is true today
Each lesson (for example lesson 1, "To be") has: a 2-sentence intro, 5 short "when to use" lines, about 6 form rows, 4 common mistakes, **one Uzbek paragraph of about 50 words**, 3 examples, and 20 questions. Nothing compares the rule with how Uzbek says the same thing. A wrong answer only shows the right answer, not **why**.

### Why it matters (your words)
"The topics are too shallow." Shallow lessons don't help students learn, and they make the app boring. Students won't use something that looks plain and doesn't explain enough. The aim is **not "very deep"**. It's **explaining more and explaining better**, so that anyone who reads it understands, even the weakest student.

### What we want in every lesson (your words, organised)

1. **Teach like a real teacher, step by step.** Don't just list facts. Show **how the sentence is built**.
2. **Give the formula for all three forms**, and say plainly **what changes**:

   | Form | Formula | Example |
   |---|---|---|
   | ➕ Positive | Subject + verb(**s**) + the rest | She **works** in a bank. |
   | ➖ Negative | Subject + **don't / doesn't** + verb + the rest | She **doesn't work** in a bank. |
   | ❓ Question | **Do / Does** + subject + verb + the rest? | **Does** she **work** in a bank? |

   Then explain **the difference** in plain words:
   - "In the **negative**, we add **doesn't** before the verb, and the verb loses its **-s**: works → doesn't work."
   - "In a **question**, **does** moves to the front, before the subject, and the verb again has no **-s**."
   - "So the difference is: in the negative, doesn't stands **after** the subject. In a question, does stands **before** the subject."
3. **Explain every part of the formula.** *Subject* = who we're talking about (I, you, he, she, it, we, they, my brother…). *Verb* = the action word. Which form it takes depends on the subject, and so on.
4. **Exceptions get their own clear part**, with examples. For example: have → has, go → goes, study → studies, and *be* doesn't use do/does.
5. **Every example has an Uzbek translation and an explanation of why it's there.** For example:
   > *I **was** at home yesterday.* = Kecha uyda **edim**.
   > Look at **was**. If it were **am**, the sentence would be about now (present). We use **was** because it happened **yesterday**, in the past.
   > Qarang: **was** soʻzi. Agar **am** boʻlganida, gap hozirgi vaqt haqida boʻlardi. Bu ish **kecha**, yaʼni oʻtmishda boʻlgani uchun **was** ishlatamiz.
6. **Uzbek is there when it's needed, but it's optional.** The lesson is in English. Wherever a student doesn't understand something, they tap to see the Uzbek. Uzbek is available:
   - for each explanation paragraph (a "Oʻzbekcha" button next to it)
   - for each example sentence
   - **for single words**: tap a hard word to see its Uzbek meaning
   That way a student who doesn't understand the English still gets it in the end.
7. **Compare with Uzbek.** Show where English works differently and where Uzbek students usually go wrong. For example, Uzbek uses an ending (*oʻquvchi**man***), but English needs a separate word (*I **am** a student*).
8. **Answer the student's questions before they ask.** A weaker student should finish the page with no "but why?" left over.
9. **Clear sections, so it feels like a big topic.** **(my proposal)**
   1. What is it? (big idea)
   2. How it's built: the formula, part by part
   3. Positive → negative → question: a formula and examples for each, then **"What's the difference?"**
   4. Exceptions and spelling rules
   5. When we use it: each use with an example and "why"
   6. Signal words (yesterday, now, every day…)
   7. English vs Uzbek: the differences
   8. Common mistakes, and why they're wrong
   9. Short summary / cheat sheet
   10. Practice

### Reference: your Grammar Desk site
You asked me to take ideas from **Grammar Desk** (https://thunder1202.github.io/grammar-desk/, repo `Thunder1202/grammar-desk`). I looked at the Present Simple lesson and its practice page.

**What to take from it**
- The lesson is split into **steps in a side menu**: General info → Teacher's rule → Student explanation → Real-life use → Examples and drill. That makes a topic feel big and organised.
- The **+ / − / ? table** with *I, you, we, they* and *he, she, it* side by side, with the changing part in bold.
- **"Negatives step by step"** and **"Questions step by step"**, plus a table for question words (*Where | does | she | live?*).
- **"do or be?"**: a small table that heads off the classic *Do you are…?* mistake.
- **"In plain words"**: a simple explanation for weaker students, after the teacher's rule.
- **The whole Practice Arena**: fair answer checking, the wrong-answer box, and questions that come back. See "Practice that works like Grammar Desk's Practice Arena" above.
- An EN / RU / UZ switch, a light/dark theme, and a calm, wide desktop layout.

**What Qadam should do better**
- In Grammar Desk the **UZ switch translates the menus, but the lesson and the drill stay in English** ("English only"). In Qadam, every explanation, example and question will have Uzbek.
- There is **no English-vs-Uzbek comparison**. Qadam will add one.
- The lesson's drill only reveals the answer. In Qadam, **every question explains why**.
- **Skip the Persona skins** (you said it doesn't have to be Persona style). Qadam gets its own look (see Part A).

### Questions: more of them, and harder kinds

**More questions:** **(my proposal)** a bank of **40 per lesson** (today it's 20). Each round takes 10–15 of them, unseen ones first, as today.

**New question types** (the ones from the call are first):

| Type | Example | What it trains |
|---|---|---|
| **Find the mistake** | *They **was** students.* → tap the wrong word → fix it to **were** | Spotting typical errors (was/were, missing verbs, wrong endings) |
| **Put the words in order** | *at / yesterday / home / was / I* → *I was at home yesterday.* | Sentence structure (the formula) |
| Choose the right form | *We ___ in the same class.* (am / is / are) | The basic rule (exists today) |
| Type the answer | *She ___ (be) tired yesterday.* → *was* | Remembering, not guessing (exists today) |
| Change the sentence | Make it negative: *He is busy.* → *He isn't busy.* | Positive / negative / question forms |
| Right or wrong? | *I have 12 years.* ✅ / ❌ | Uzbek-influenced mistakes |
| Translate | *Kecha uyda edim.* → *I was at home yesterday.* | Moving from Uzbek to English |
| Choose the tense | *I ___ (go) to school every day / yesterday / now* | Telling tenses apart (later lessons) |

**Every question gets a "why".** When a student answers wrong, they see:
- the right answer
- **why** it's right, in English and Uzbek. For example: "*was* is for one person (I/he/she/it), *were* is for more than one (you/we/they)." / "*was* – bitta shaxs uchun, *were* – koʻplik uchun."
- **(my proposal)** a link back to the part of the lesson that explains it

**Questions only use grammar already studied** (this rule stays).

### Practice that works like Grammar Desk's Practice Arena
You said the Practice Arena is "a really good thing", with a lot of work behind it. Qadam's grammar practice should work the same way, adapted to Qadam (not a straight copy). What it does today, from its code (`practice.js`):

1. **Fair answer checking.** It checks the **words**, not the small things:
   - **Capital letters don't matter:** *she works* = *She works*.
   - **Punctuation doesn't matter:** a missing full stop, comma or question mark is not a mistake.
   - Extra spaces and curly apostrophes (’) don't matter.
   - **Short and full forms are both right:** don't = do not, I'm = I am, can't = cannot, won't = will not, 's = is/has, 'd = would/had, 'll = will. Even *dont* without the apostrophe counts.
   - **What still must be exact:** spelling, word order, and the verb form.
   - A question can list **several right answers**.
   - A small "How your answers are checked" note (English and Uzbek) tells students all this, and asks them to still write properly.
2. **You see your own answer next to the right one.** After checking, your answer stays in the box (green or red). Under it is a box that shows "Wrong", the right answer, the rule in one line, an extra note, and the Uzbek translation.
3. **Wrong questions come back.** A missed question returns about 4 questions later, marked "Try this one again", until you get it right.
4. **Exercises in small groups.** Each topic has 11–12 short exercises (form, spelling, negatives, questions, short answers, time words, comparing with a similar tense, find the mistake, word order). Numbered buttons at the top let you jump between them, and finished ones get a ✓.
5. **Live counters:** right, wrong, and how many are left, plus a progress bar.
6. **A "Translation" button** on each question shows the Uzbek sentence.
7. **End of each exercise:** a score and a list of **the hard questions with their answers**.
8. **Final results:** % right on the first try, a message for your grade, a bar for each exercise, the list of hard questions, a **"Practise the hard ones again"** button, and "Start all over" (with a confirm box).
9. **Progress is saved**, so leaving and coming back continues where you stopped.

**How it fits Qadam's strict rules** **(my proposal)**: practice works like the Arena above (repeat until mastered, no stress). The **"% right on the first try"** is the score that counts for Qadam's pass mark (today 9/10) and is sent to the uncle. So students learn in a forgiving way, and the uncle still sees an honest score.

### Two tries before the answer (your words, after trying the mockup)
1. **First wrong answer:** show **"Not quite. Try again"**, but **don't show the answer**. **(my proposal)** Show a small hint that points to the rule without giving the answer away, e.g. "Is *go* a regular verb?" / "*go* toʻgʻri feʼlmi?". For a choose question, the wrong option is greyed out.
2. **Right on the second try:** "Right, on the second try." It counts as **not right first time**.
3. **Wrong again:** now show the right answer, the **why** (English + Uzbek) and the translation, like today.
4. **Remember everything.** The app saves every try: what the student typed the first time, what they typed the second time, and whether the answer was shown. This goes to the uncle.
5. **Don't let students trick it.** Once the answer was shown, the student knows it, so typing it later proves nothing.
   - When a missed question comes back, it says **"Practice only: this doesn't change your score"**.
   - **(my proposal)** It comes back as a **twin question**: same rule, different sentence (e.g. *We goed* → *They buyed*). That way copying the answer from memory doesn't work.
   - "Start all over" and "Practise the hard ones again" **don't erase** the first-try score. The first try is saved on the server, so clearing the browser or using another phone doesn't reset it either (see "How students and the uncle are connected").
6. **What the uncle sees** for each practice: right on the 1st try / right on the 2nd try / answer shown, and a list of the questions that needed help, with the student's own wrong answers.

### Practice screen: fixes to the look (found while checking the mockup)
The practice screen looked strange in the narrow browser pane. Things to fix in the real build:
- Two buttons show up as **empty boxes** ("Back to the lesson", and the mockup-only "Jump to results").
- The progress bar is squeezed next to the Right / Wrong / Left counters. It should get its own line.
- On a narrow screen the "Not quite" box keeps two columns and gets cramped. It should stack.
- The red answer box is too heavy. Keep the red border, but keep the text easy to read.
- In the Translate exercise, the "Translation" line repeats the right answer.
- On a phone, the bottom menu can cover the "Next question" button.

### How we'll write 36 lessons **(my proposal)**
1. **Pilot:** rewrite lessons 1–3 fully in the new style. You (and ideally an Uzbek English teacher) read them and say what to change.
2. Then do the rest in batches of 6, checking each batch before moving on.
3. The old lesson format keeps working until each lesson is replaced, so the app is never broken in between.

---

## Part C · New levels (later)

A1, A2, C1, C2, pre-IELTS and IELTS. The `curriculum/` and `content-map/` folders already outline Starter → C2. IELTS is new and needs its own plan (it doesn't follow the "not IELTS" writing rule that B1/B2 use). We'll plan Part C properly once A and B are done.

---

## Not doing (for now)
- No new levels during Parts A and B.
- No paid features, no app-store app.
- No change to the bot's private data. The bot code stays off GitHub.

## Questions still open (for you)
1. **Who is it for?** Still mainly the nephews (up to 4), or will it open to other students? This decides how sign-in, the uncle's reports and the database are built.
2. **Keep the Telegram mini app as well?** **(my proposal)** Yes. It's the same site, so it costs almost nothing.
3. **Design direction:** we'll pick from the mockups.
4. **Who checks the Uzbek?** Is there a teacher or a native speaker to proofread the new grammar lessons?
5. **Approach for the website:** 1, 2 or 3 (my proposal is 1).
