# English Learning App — Project Brief (Draft 1)

> This is what I understand so far. Read it, fix anything wrong, then answer the questions at the bottom.
> You can write your answer after each **Answer:** line. If my suggestion is fine, just write **ok**.

---

## 1. What we are building

A website for learning English that opens **inside Telegram** (a Telegram "Mini App"), plus a **Telegram bot** that connects the student and the person who tracks him.

**People:**

| Role | Who (first real user) | What they do |
|---|---|---|
| **Student** | Your friend's nephew. Uzbek, speaks Uzbek (maybe Russian). English level unknown. | Watches videos, learns words, does exercises, moves level by level. |
| **Tracker** | Your friend (the uncle). | Gets reports from the bot: what the student did, what he skipped, what he likes, where he needs a push. |

**Rule:** every student is linked to **one tracker**.

**Goal:** you will sell this later, so it has to be good quality and work for many students and trackers, not just one family.

## 2. Main ideas (what you already decided)

- **All skills at the same time**: videos (listening), words (vocabulary), grammar, reading, exercises.
- **Slow and steady**: no jumping from beginner to C2. He moves up only when he really understands.
- **Lots of exercises**, with extra practice on whatever he finds hard.
- **I (Claude) write the content**: topics, explanations and exercises. **Videos come from the internet** (YouTube).
- **Answer checking is friendly**: a missing comma or a tiny typo still counts as **correct**, with a small note about the mistake. A real mistake counts as wrong.
- **Explanations in Uzbek**, maybe Russian later.
- **The Telegram bot**:
  - reminds the student what he has to do and what he hasn't done yet
  - tells the tracker about the student's progress and problems (AI-written report)

## 2b. Answers so far (29 Nov 2026)

- **Age:** mostly 10–14, but it should also work for older learners (16+, even adults). → Topics and design are teen-friendly, not babyish.
- **"Learning boards"** = the full level roadmap, A1 → C2, every topic covered, with all four skills: **listening, reading, writing, speaking**.
- **Explanation language:** Uzbek by default. Russian explanations are optional, added later.
- **Speaking:** the app gives a question → the student records a voice message on his phone → the bot sends it to the tracker.
- **Full curriculum plan:** see the [`curriculum/`](curriculum/00-overview.md) folder.

## 3. First step (when you say go)

**HTML + CSS only.** No backend, no real bot, no database. Just screens you can click through, to see how it looks and works.

Screens I plan to show:

1. Placement test (finds his starting level)
2. Student home: today's tasks, streak, current level
3. Level map: A0 → A1 → A2 → B1 → B2 → C1 → C2, each level split into units and lessons
4. Lesson page: video → new words → grammar → exercises
5. Exercise screens (several types, see question 19)
6. "Correct, but small mistake" feedback screen
7. Word review (flashcards)
8. Tracker dashboard: what the student did and didn't do, strong and weak skills
9. Mockup of the Telegram bot messages: student reminder + tracker report

## 4. Example: tracker report from the bot (my idea)

```
📊 Report for Aziz — Tuesday

✅ Done: Lesson 12 "Past Simple" (score 86%)
✅ Done: 25 words reviewed
❌ Not done: Listening homework (video 3)

💪 Strong: vocabulary, reading
⚠️ Weak: listening, irregular verbs (went, saw, ate)
❤️ Likes: video lessons. Spends the most time on them.
👉 Suggestion: ask him to re-watch video 3 and say 3 sentences about yesterday.

🔥 Streak: 6 days
```

---

## 5. Questions — please answer

### A. The student

**1.** How old is the nephew? (A kid needs a colourful, playful design. A teenager or adult needs a cleaner one.)
**Answer:**

**2.** Can he read the English (Latin) alphabet already? Does he know any English at all?
**Answer:**

**3.** How much time per day should he study? *(My suggestion: 20–30 minutes a day, 6 days a week.)*
**Answer:**

**4.** Will he use a phone or a computer? *(My suggestion: phone first, because it opens from Telegram.)*
**Answer:**

**5.** Uzbek explanations in **Latin** script (o'zbekcha) or **Cyrillic** (ўзбекча)?
**Answer:**

**6.** Should the Uzbek explanations get less as he levels up? *(My suggestion: lots of Uzbek at A0–A1, then less and less, almost all English at B2+.)*
**Answer:**

### B. The tracker (the uncle)

**7.** What language should the reports be in? *(My suggestion: Uzbek.)*
**Answer:**

**8.** How often should the tracker get reports? *(My suggestion: a short report every evening, a bigger one every Sunday, and an instant alert if the student skips 2 days in a row.)*
**Answer:**

**9.** Should the tracker only get Telegram messages, or also have a dashboard page in the app?
**Answer:**

**10.** Can the tracker give homework himself, or does the app decide everything?
**Answer:**

**11.** Can the tracker send the student messages or rewards through the bot? (Like "Good job! 👍")
**Answer:**

### C. Lessons and levels

**12.** Levels: A0 (zero) → A1 → A2 → B1 → B2 → C1 → C2. Each level has units, and each unit has lessons. Is that ok?
**Answer:**

**13.** Lesson order: **video → new words → grammar → exercises → mini test**. Is that ok?
**Answer:**

**14.** What score does he need to unlock the next lesson? *(My suggestion: 80%. Below that, he gets extra practice and tries again.)*
**Answer:**

**15.** Speaking practice: he talks into the microphone and the app checks his pronunciation. Do you want this in the first version, or later? (It's harder and costs more.)
**Answer:**

**16.** You said "**learning boards**". What did you mean? Flashcards? A whiteboard? Something else?
**Answer:**

**17.** Old words come back for review (after 1 day, 3 days, 1 week, 1 month) so he doesn't forget them. Is that ok?
**Answer:**

**18.** A big exam at the end of each level before he moves up?
**Answer:**

### D. Exercises and checking

**19.** Which exercise types do you want? Delete the ones you don't want:
- Choose the right answer (multiple choice)
- Fill in the missing word
- Match pairs (word ↔ picture, or word ↔ Uzbek translation)
- Put the words in the right order
- Listen and type what you hear
- Translate Uzbek → English
- Write your own sentence
- Watch the video, then answer questions
- Speak (see question 15)

**Answer:**

**20.** Which mistakes count as "small" (still correct, with a note)? *(My suggestion: missing commas or periods, capital letters, one wrong letter in a long word.)* Is a wrong **a / the** small, or a real mistake?
**Answer:**

**21.** For free writing ("write 3 sentences about your family"), should AI check it? (Very useful, but every check costs a little money.)
**Answer:**

### E. Videos

**22.** Videos will be **embedded from YouTube** (they play inside the app, but stay on YouTube). That's the legal way when you sell the app. Do you know any channels you like?
**Answer:**

**23.** If he is a kid: should videos be only kids' channels?
**Answer:**

### F. Motivation and "what he likes"

**24.** How much game feel? (points, streaks 🔥, badges, a leaderboard against other students)
**Answer:**

**25.** How should the app learn "what he likes"? *(My suggestion: it watches what he finishes fast, what he skips and where he spends time, and after each lesson he taps 😀 😐 😞.)* Should it also ask about his hobbies (football, games, cars) and use them in examples?
**Answer:**

**26.** Reminders: what time of day, and how many per day? *(My suggestion: 1 reminder at a time he picks, plus 1 more in the evening if he hasn't studied yet.)*
**Answer:**

### G. Telegram bot

**27.** Should the student be able to **chat with the AI bot** and ask questions? (Like "What does 'although' mean?" or "Check my sentence.")
**Answer:**

**28.** Look at the report example in section 4. What would you add or remove?
**Answer:**

### H. Selling

**29.** Who will pay? Parents? Teachers? Learning centers?
**Answer:**

**30.** Can **one tracker have several students**? (A parent with 3 kids, or a teacher with 20 students.) This changes the design a lot.
**Answer:**

**31.** "Maybe I will add Russian progression too" means which one?
- (a) Russian as a **second explanation language** (for Russian speakers learning English)
- (b) **Learning Russian** as a second course in the same app

**Answer:**

**32.** Do you have a name for the app?
**Answer:**

### I. The look (for the HTML mockup)

**33.** Style: colourful and playful, or clean and serious? Any apps whose look you like?
**Answer:**

**34.** Look at the screen list in section 3. Add or remove anything?
**Answer:**
