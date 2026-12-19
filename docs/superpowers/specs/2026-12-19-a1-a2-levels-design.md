# A1 and A2 levels, starting level, placement test: design

Date: 2026-12-19 · Status: self-reviewed against the whole A1 → C2 ladder (the owner asked Claude to check it, because he couldn't read it now); waiting for the owner's go-ahead to build.

## Why

The site only has B1 and B2. Beginners (the course is for Uzbek teens, the owner's nephew first) need A1 and A2 before B1. The levels must get harder step by step: A1 → A2 → B1 → B2 and later C1 → C2. Nothing should feel forced, repeated for no reason, or suddenly too hard. The owner also wants an optional placement test ("mini exam") he can open himself, to see how hard it is and to help decide where a student starts.

## Goals

1. **A1 and A2 as full levels**, built the same way as B1/B2: 18 units each, every unit with a grammar lesson, words, listening and writing, plus review tests and checkpoints.
2. **The owner (or a tutor) picks each student's starting level**: A1, A2, B1 or B2. Levels after it open in order. Levels before it count as skipped but stay open for practice.
3. **Current students do not move.** A student with no starting level saved stays exactly where they are now (B1, then B2).
4. **An optional placement test**: about 15 minutes, starts easy and gets harder, and ends with a suggested level. It only suggests; the owner decides.
5. **Gradual difficulty, checked by tests and by reading**: see "The difficulty ladder" and "Checking the level".

## Not doing (now)

- Starter (A0) level, C1, C2, IELTS. Notes for C1/C2 are at the end so they fit later.
- Speaking tasks and voice messages (the website has none yet for B1 either).
- A listening part in the placement test (audio questions need recordings; grammar, words and reading are enough to place a student).
- A required placement test. It stays optional.

## Approach chosen

- **Listening (owner's choice):**
  - A1 uses VOA *Let's Learn English, Level 1*. It's public domain, slow and made for beginners. `content-map/01-starter-A1.md` already maps an A1 unit to each VOA lesson, with checked questions. Because it is public domain, the audio can be saved on our own site, so it keeps working if VOA removes it.
  - A2 uses BBC Learning English *Real Easy English* (made for A2), linked the same way B1 links *6 Minute English*.
  - Rejected: our own dialogues read by the site's voice. They would fit each unit perfectly but sound robotic, and students would never hear real people.
- **18 units per level, not the 20 in `curriculum/`.** All the site's unlocking, review and checkpoint logic is built for 18, so keeping 18 reuses all of it. Each merge below moves a point to where the next level already teaches it, so the unit taking it in doesn't grow heavier:
  - **A1, unit 13 "Clothes & Weather":** its grammar, present continuous vs present simple, is exactly A2 unit 1. So A1 drops the contrast. Unit 12 "What Are You Doing?" keeps present continuous and takes over the clothes and weather words.
  - **A1, unit 14 "Shopping":** its grammar, How much / How many, is taught properly in A2 unit 5. So A1 drops it. Unit 7 becomes "Food and Shopping": the grammar stays some / any. *How much is it?* and prices are taught as a phrase and as words, not as grammar.
  - **A2, unit 20 "Then and Now":** review only, so it's dropped. The checkpoints already review.
  - **A2, unit 12 "Films & TV" (-ed / -ing adjectives):** merges into unit 16 "Feelings".

## Fixes found in the self-review

1. **The B1 on the site isn't the B1 in `curriculum/04-B1.md`.**
   - **The problem:** the built B1 starts again from the beginning: to be, present simple, past simple and so on, each with a full beginner explanation. 13 of its 18 grammar topics are ones A1/A2 will already have taught: to be, present simple, present continuous, simple vs continuous, past simple, past continuous, present perfect, perfect vs past, future forms, comparatives, modal verbs, quantifiers and the first conditional. A student coming up from A2 would redo all of it, which feels forced.
   - **Fix:** for a student whose starting level was A1 or A2, those 13 B1 grammar lessons start with a banner: "You learned this in A1/A2. Read the summary if you like, then take the short test." The grammar step then passes with a **short test**, about 15 of the lesson's harder questions, instead of the full set. The full lesson stays one tap away.
   - B1 words, listening and writing are new material and don't change.
   - Students who start at B1, like everyone today, see B1 exactly as now.
2. **Uzbek is hidden by default on lesson pages** (each block has an "Oʻzbekcha" button). An A1 beginner can't read the English explanation.
   - **Fix:** on A1 and A2 pages, all Uzbek opens by default. Students can still close it. B1 and B2 keep today's behaviour.
   - This matches the teaching plan: about 80% Uzbek at A1, fading to about 40% at B1.
3. **The B1 vocabulary is a big step up** ("inherit, emigrate, heritage, adapt").
   - **Fix:** A2 units 1–12 stay concrete and everyday. Units 13–18 add a few more general words (for example *decide, improve, culture, change*), so the step into B1 is smaller.
4. **Grammar lessons are long for a young beginner** (B1/B2 lessons have 40–48 questions).
   - **Fix:** at least 30 questions per A1 lesson and at least 35 per A2 lesson. B1/B2 stay at 40+. The content tests check each level's minimum.
5. **Writing length should rise within a level too, not only between levels.**
   - A1: the minimum word count rises from 15 words (unit 1, "write 3 sentences about yourself") to 35.
   - A2: it rises from 40 to 70.
   - B1 stays at 100.
6. **Small grammar order fixes:**
   - Object pronouns (*me, him, them*) belong in A1, not late A2. A1 unit 11 "Around Town" teaches imperatives with object pronouns (*Follow me. Ask him.*). Place prepositions are already in A1 unit 4, so they move to words only.
   - A2 unit 16 "Feelings" keeps possessive pronouns (*mine, yours*) and takes in -ed / -ing adjectives. Both are small points.

## The difficulty ladder (after the fixes)

| | A1 | A2 | B1 (built) | B2 (built) |
|---|---|---|---|---|
| Grammar per unit | 1 small point | 1 point | 1 point, deeper | 1 point, advanced |
| Lesson questions (minimum) | 30 | 35 | 40+ | 40+ |
| New words per unit | 15, concrete | 20, everyday → a few general | 25, B1 | 25, B2 |
| Average question length | about 5 words | about 6–7 | 7.5 (measured) | 8.3 (measured) |
| Writing, minimum words | 15 → 35 | 40 → 70 | 100 | as now |
| Uzbek on lesson pages | open by default | open by default | behind the button | behind the button |
| Listening | VOA Level 1, slow, with subtitles | BBC Real Easy English | BBC 6 Minute English | as now |

### A1 units (18)
1. Hello! (to be)
2. My Family (have got, 's)
3. My Things (a/an, plurals, this/that)
4. My Home (there is/are, in/on/under)
5. My Day (present simple I/you/we/they)
6. His Day, Her Day (he/she -s, doesn't)
7. Food and Shopping (like, some/any)
8. At School (do/does questions, always/never)
9. I Can Swim! (can/can't)
10. My Free Time (love/like/hate + -ing)
11. Around Town (imperatives, object pronouns)
12. What Are You Doing? (present continuous; clothes, weather)
13. What Do They Look Like? (adjectives, very/really)
14. Birthdays & Holidays (in/on/at time, 1st/2nd)
15. Yesterday (was/were)
16. What Did You Do? (past simple -ed, did/didn't)
17. A Trip to Samarkand (past simple irregular)
18. My Plans (be going to)

### A2 units (18)
1. New Friends (present simple vs continuous)
2. City Life (comparatives)
3. The Best in the World (superlatives)
4. A Strange Day (past continuous + past simple)
5. Let's Cook! (countable/uncountable, much/many/a few/a little, How much/How many)
6. Have You Ever…? (present perfect ever/never)
7. The Future (will/won't)
8. Rules (must/have to)
9. Healthy Life (should)
10. Dream Jobs (want to/would like to, will vs going to)
11. Sport (adverbs, too/enough)
12. My Phone & Me (verb + -ing / to)
13. Holiday Plans (present continuous for future)
14. Nature (first conditional)
15. Feelings (-ed/-ing adjectives, mine/yours)
16. Shopping Online (basic phrasal verbs, Could I…?)
17. People I Admire (who/which/that)
18. Celebrations (present perfect just/already/yet)

The last A2 unit, *just / already / yet*, leads straight into B1's present perfect lessons.

## How it works

### Starting level
- A new saved value per student: `level-start` = "a1" | "a2" | "b1" | "b2". It is stored in the existing per-person data table (`web.kv`), so there is no database change.
- **Who can set it:** the owner and the student's tutor, with a level picker on the Supervisor page. A student can't set their own: the server refuses a student writing this key.
- **No value saved means B1**, which is today's behaviour, so nobody's progress changes.
- **The current level** is the first level, from the starting level onwards, that isn't finished.
- **The level order becomes A1 → A2 → B1 → B2.** "Finish A1 first" works like today's "Finish B1 first". Skipped levels are marked "Skipped" and stay open for practice.

### Placement test
- **Where:** a page `/placement`, linked from the menu as "Level test · Daraja testi". Anyone signed in can take it, any number of times.
- **What:** 4 parts of 8 questions, 32 in all, from easy to hard. Each part is matched to what that level on the site actually teaches:
  - **A1 part:** the A1 grammar and words above.
  - **A2 part:** the A2 grammar and words above.
  - **B1 part:** built-B1 points A2 doesn't cover: used to, the second conditional, the passive, reported speech and articles, with B1 words.
  - **B2 part:** built-B2 points: third and mixed conditionals, modals of deduction, reporting verbs, participle clauses.
- **Question types:** each part mixes choose, typed answers and a short reading with 2 questions. Typed answers mean guessing can't reach the pass mark.
- **Result:** the suggested level is the highest part passed (6 of 8 or more), counting from A1 and stopping at the first part that's failed. Passing everything gives "B2 (C1 is not ready yet)". The result page shows a score for each part and the suggestion.
- **Saving:** the result is saved (`placement`), so the owner and tutor see it on the Supervisor page next to the level picker.
- **Language:** instructions in English and Uzbek.

### A1 and A2 content (per unit, same shape as B1)
- **Grammar lesson:** the same 10-section format, with 30 questions or more (A1) and 35 or more (A2). The Uzbek is complete and opens by default. English example sentences are short, and A1 uses only words taught so far.
- **Words:** 15 a unit (A1) or 20 (A2). Each has its Uzbek meaning, an example sentence and the example in Uzbek. Where the content map already lists a unit's words, those are used.
- **Listening:** one VOA lesson (A1) or one Real Easy English episode (A2), with 5 questions in English and Uzbek, written from the transcript.
- **Writing:** simple types at A1 (profile, message, postcard, diary) and email, short story and description at A2. The minimum word count rises unit by unit, as above.
- **Reviews and checkpoints:** the same rules as B1, built from the level's own questions.

## Checking the level
Automatic tests that run with the other tests:
1. **Known words (the 95% rule from `plan/02-quality-rules.md`):**
   - Every A1 grammar question and word example should use mostly known words: a fixed list of about 300 very common words (*the, I, is, go, school…*) plus the A1 words taught up to that unit. At least 95% of the words must be known.
   - A2 is checked the same way, counting A1 words too. The test prints any unknown words, so they get fixed or taught.
2. **Grammar order:** a list of grammar markers must not appear in a unit's examples before the unit that teaches it. For example: no *will*, *have + V3* or *if … will* in A1; no *would have* in A2.
3. **Length and load:** average question length, word count and writing minimums must follow the ladder table.
4. **Word level (owner's request: no hard words in A1):**
   - A reference list of A1 words and A2 words is saved in the project, based on the Oxford 3000 levels and the words already chosen in `content-map/`.
   - A test fails if an A1 unit teaches a word that isn't on the A1 list, or an A2 unit teaches a word above A2.
   - Words must also be useful for a 10–14-year-old, as `plan/02-quality-rules.md` says: concrete at A1, no *mortgage* or *festival*-type words. The same list feeds the 95% known-words check above.
5. **Listening level:** every chosen episode must meet the quality rules for its level before it's used:
   - A1: at most 4 minutes and about 110 words a minute, with subtitles.
   - A2: at most 6 minutes and about 130 words a minute.
   - The episode's transcript must also pass the 95% known-words check against the level's word list. Words it needs that aren't on the list are taught before the listening, as the teaching plan says. An episode that fails is swapped for another.
6. **Hand check:** I read each finished level against the curriculum's "At the end of A1, he can…" list. I also read A1 unit 18 next to A2 unit 1, and A2 unit 18 next to B1 unit 1, to check there's no jump.

## Build order
1. Level groundwork:
   - A1/A2 in the level list
   - the starting level and the Supervisor's level picker
   - the new unlocking order
   - Uzbek open by default at A1/A2
   - the B1 short-test banner for students who came from A2
   - tests for all of the above
2. The placement test, so the owner can try it early.
3. A1 units, three at a time, each with its grammar, words, listening and writing.
4. A2 units, the same way.
5. The difficulty checks above, and a short report.

Each step is tested, committed, pushed and deployed when it's done, as in the rest of this project.

## Reading section later (not built now, owner's plan)
A reading step per unit is planned later. This design keeps it easy to add:
- Each unit's word list is the single source of truth.
- A reading text would be written only with that unit's words, earlier units' words and the common-word list, and pass the same 95% known-words test.
- That way reading practises the words the student is learning, at their level.
- Text length would grow by level, following the teaching plan: A1 80–150 words, A2 150–250.

## Notes for C1 and C2 later (not built now)
- The built B2 already teaches three points `curriculum/06-C1.md` puts at C1: cleft sentences (B2 unit 17), participle clauses (B2 unit 16) and discourse markers (B2 unit 18). C1 units 3, 5 and 15 must therefore go deeper (inversion, fronting, academic cohesion), not repeat them.
- `curriculum/06-C1.md` has 16 units and `07-C2.md` has 14. The site has 18 per level. Decide when C1 starts: either add C1/C2 units to reach 18, or make the unit count per level flexible.
- C1/C2 explanations are English with an Uzbek glossary only, so the "Oʻzbekcha" boxes would show short glossaries instead of full translations.

## Left to the builder
- Exact placement test questions.
- Picking each A2 episode from the Real Easy English list.
- The VOA lesson for each A1 unit where the content map doesn't give one.
- The 300-word common list, and the A1/A2 reference word lists.
- Small layout details of the level picker, the test page and the B1 banner.

## Risks
- **VOA:** VOA's future is uncertain. Saving its public-domain audio on our site covers this. BBC links could also change; that's the same risk B1 already has.
- **Uzbek text:** it's written by Claude. The owner or a teacher should read it, as for B2.
- **Size:** this is the biggest content job so far, 36 units. It will take many sessions. Each finished group of units is usable on its own.
