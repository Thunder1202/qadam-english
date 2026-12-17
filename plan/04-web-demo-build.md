# Qadam Website (demo stage) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the new Qadam English website in a new `web/` folder as a full, clickable demo with sample data: sign-in, home, levels, unit steps (Words, Grammar, Listen, Writing), the deep Past Simple lesson, practice with two tries, and the Supervisor's page.

**Architecture:** A Next.js (App Router) + TypeScript app in `web/`, deployed to Vercel later. The logic for answer checking, the practice flow, typing checks and word-sentence checks lives in pure functions under `web/src/lib/`, each with unit tests. Screens are React components that use those functions and sample data under `web/src/data/`. During the demo stage, state is kept in `localStorage` behind one small `store` module. That module is what later gets swapped for server calls (Neon Postgres via Vercel). The old app in `app/` is not touched.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, plain CSS (global tokens + CSS Modules, ported from the mockup), `next/font/google` (Bricolage Grotesque, Onest), Vitest + Testing Library for unit tests, Playwright for one smoke test per screen. Node 24 / npm 11 are installed.

**Spec:** `plan/03-website-design-grammar.md` (Decisions, Part A, Part B, "How students and the uncle are connected", "Uncle's view", "Two tries before the answer", "Practice screen: fixes"). Look reference: `mockup/website-v2/index.html`. Lesson content: `plan/samples/b1-05-past-simple.md`.

**Scope (owner, 17 Dec):** a whole working website with **6 full units of B1**. Each unit has all 4 steps fully done: Words, Grammar (deep lesson + practice), Listening and Writing. The other units appear but are marked "coming soon". After that, in this order: the rest of B1 and B2 → A1, A2 → C1, C2, Pre-IELTS, IELTS.

## Global Constraints

- Everything new lives in `web/`. Do not modify `app/`, `bot/`, `mockup/` or `plan/samples/`.
- The checking role is called **"Supervisor"**, Uzbek **"Nazoratchi"**. The word "uncle" never appears in the UI or the code.
- Uzbek uses ʻ (U+02BB) in oʻ/gʻ and ʼ (U+02BC) for tutuq belgisi. Never a plain `'`.
- A banner on every page reads "Demo: sample content, nothing is sent". It is controlled by one flag, `DEMO` in `web/src/lib/config.ts`.
- Light and dark themes. A theme toggle is saved in `localStorage['qd-theme']`, and the default follows the system.
- The layout works at 375×812 (bottom nav, nothing hidden behind it) and from 1280 wide up (sidebar).
- No secrets, tokens or real codes in the repo. Demo codes are fake and listed in `web/src/data/demo.ts`.
- No real people's names. Students are Aziz, Malika, Javohir; the Supervisor is "Supervisor".
- **Strict order (owner):** the next unit stays locked until **every step of the current unit is passed** (Words incl. the own sentences sent, Grammar practice, Listening, Writing). Review tests and the checkpoint lock the next unit the same way. A locked unit says why, in English and Uzbek ("Finish Writing in Unit 2 first · Avval 2-unitdagi Writing ni tugating"). Only the Supervisor can see everything.
- Pass marks: words quiz 9/10, grammar 90% right on the first try, listening all correct, review test 90%.
- Commit locally after each task with the message format `web: <what>`. **Never push** without the owner's OK.

## Review Focus

1. **Answer typing variety:** curly apostrophes (`didn’t`), `didnt`, double spaces, a trailing `?`, and capital letters must all count as right, while a wrong verb form (`goed`) must not. *(Task 2 tests.)*
2. **Reloading mid-practice:** a student who refreshes after seeing the answer must not get a fresh first try. The first-try result is saved before the answer is shown. *(Task 3 test `first try survives reload`.)*
3. **Uzbek characters in the fonts:** ʻ and ʼ must render in Bricolage Grotesque and Onest, or a fallback that has them, not as tofu boxes. *(Task 4: Playwright screenshot check plus a `font-family` fallback list.)*
4. **Phone width 375px:** no sideways scroll, and the bottom nav never covers the main button of a screen. *(Task 4 Playwright test `no overflow at 375`, and one per screen in Tasks 6–9.)*
5. **Word-sentence check with irregular forms:** using *went* for the word *go* counts as using the word, and copying the example sentence does not count. *(Task 8 tests.)*

---

### Task 1: Project scaffold, tokens, fonts, theme

**Files:**
- Create: `web/` via `npx create-next-app@latest web --ts --app --eslint --src-dir --no-tailwind --import-alias "@/*" --use-npm`
- Create: `web/src/app/globals.css` (colour tokens ported from `mockup/website-v2/index.html:14-30`, light + `[data-theme="dark"]`)
- Create: `web/src/lib/config.ts`, `web/src/lib/theme.ts`, `web/src/components/ThemeToggle.tsx`, `web/src/components/DemoBanner.tsx`
- Create: `web/vitest.config.ts`, `web/playwright.config.ts`
- Test: `web/src/lib/theme.test.ts`

**Interfaces:**
- Produces: `DEMO: boolean`. `getTheme(): "light"|"dark"`, `setTheme(t): void` (writes `qd-theme` and sets `document.documentElement.dataset.theme`). CSS variables `--bg --surface --surface-2 --ink --ink-2 --ink-3 --line --lapis --firuza --saffron --anor --ok` (each with a `-bg` variant where the mockup has one), `--display`, `--body`.

- [ ] Write the test `theme.test.ts`: `setTheme("dark")` → `localStorage['qd-theme']==="dark"` and `dataset.theme==="dark"`; with nothing saved and `prefers-color-scheme: dark` mocked → `getTheme()==="dark"`.
- [ ] Run `npm --prefix web test -- theme`. Expected: FAIL.
- [ ] Implement `theme.ts`, the toggle and the banner. Fonts via `next/font/google` with a fallback stack `system-ui, "Segoe UI", Roboto, Arial` so ʻ always renders. Add an inline script in `layout.tsx` that sets the theme before paint.
- [ ] Run `npm --prefix web test` → PASS, and `npm --prefix web run build` → succeeds.
- [ ] Commit: `web: scaffold Next.js app with theme and tokens`.

### Task 2: Fair answer checking

**Files:** Create `web/src/lib/check.ts`. Test: `web/src/lib/check.test.ts`.

**Interfaces:** Produces `normalize(s: string): string` and `isRight(given: string, accepted: string[]): boolean`.

- [ ] Write tests:
  - `isRight("she didn’t go to school", ["She didn't go to school."])` is true
  - `isRight("She didnt go to school", [...])` is true
  - `isRight("She did not  go to school?", [...])` is true
  - `isRight("She goed to school.", ["She went to school."])` is false
  - `isRight("", ["x"])` is false
  - `isRight("Yesterday I read a book", ["I read a book yesterday.","Yesterday I read a book."])` is true
  - short and full forms are equal for didn't, don't, doesn't, wasn't, weren't, isn't, aren't, can't/cannot, won't, I'm, 're, 've, 'll
- [ ] Run → FAIL. Implement by porting the rules from `mockup/website-v2/index.html:1144-1146`, adding `didnt`/`dont` without the apostrophe. Run → PASS. Commit: `web: fair answer checking`.

### Task 3: Practice engine with two tries

**Files:** Create `web/src/lib/practice.ts`, `web/src/lib/types.ts`. Test: `web/src/lib/practice.test.ts`.

**Interfaces:**
- `types.ts` produces:
  - `Question = { id: string; kind: "type"|"full"|"choose"|"mistake"|"order"|"rightwrong"|"translate"; prompt: string; accepted: string[]; options?: string[]; words?: string[]; badIndex?: number; hint: [en: string, uz: string]; why: [en: string, uz: string]; tr: string; twinId?: string }`
  - `Exercise = { id: string; title: [string,string]; instr: [string,string]; questions: Question[] }`
  - `Attempt = { qid: string; tries: string[]; result: "first"|"second"|"shown"; practiceOnly: boolean; at: number }`
- `practice.ts` produces:
  - `startSession(ex: Exercise[], saved?: Attempt[]): Session`
  - `answer(s: Session, given: string): { s: Session; outcome: "right"|"tryAgain"|"shown" }`
  - `current(s): Question | null`
  - `firstTryScore(s): { right: number; total: number; pct: number }`
  - `attempts(s): Attempt[]`

- [ ] Write tests:
  - `wrong once → tryAgain, answer not exposed`: the outcome is `"tryAgain"` and the session holds no `revealed` flag
  - `right on second → result "second", not counted in firstTryScore`
  - `wrong twice → "shown", question re-queued about 2 later as its twin (twinId) with practiceOnly true`
  - `practiceOnly answers never change firstTryScore`
  - `first try survives reload`: `startSession(ex, attempts(s))` after a "shown" keeps `result:"shown"`
  - `restart keeps first-try results`
- [ ] Run → FAIL. Implement (pure, immutable updates, using `isRight` from Task 2). Run → PASS. Commit: `web: practice engine with two tries`.

### Task 4: App shell and layout

**Files:**
- Create: `web/src/components/Shell.tsx` (sidebar ≥1024px, bottom nav <1024px), `web/src/components/Girih.tsx` (SVG pattern from the mockup), `web/src/components/ui.module.css` (buttons incl. a visible `.ghost`, pills, cards, bars)
- Create: `web/src/lib/store.ts`
- Test: `web/e2e/shell.spec.ts`

**Interfaces:**
- Produces: `store.get<T>(key: string, fallback: T): T`, `store.set(key: string, v: unknown): void` (localStorage, prefix `qd:`). This is the only place that persists data, and it gets swapped for the API later.
- `<Shell role="student"|"supervisor">` wraps pages.

- [ ] Write Playwright tests:
  - `no overflow at 375`: `scrollWidth <= 375` on `/home`
  - `bottom nav doesn't cover main action`: the bounding box of `[data-main-action]` sits above the nav
  - `ʻ renders`: the computed font of the `.uz` sample isn't the last-resort fallback (check `document.fonts.check`)
- [ ] Implement, run `npx --prefix web playwright test shell` → PASS. Commit: `web: app shell, nav and store`.

### Task 5: Sample data

**Files:**
- Create: `web/src/data/demo.ts` (demo codes: `QD-AZIZ` student, `QD-MALI` student, `QD-JAVO` student, `QD-SUPV` supervisor)
- Create: `web/src/data/levels.ts` (A1, A2, B1, B2, C1, C2, Pre-IELTS, IELTS; B1 and B2 open, the rest `soon`), `web/src/data/b1.ts` (18 unit titles; units 1–6 full, 7–18 "coming soon"; data copied from `app/data/b1.js`), `web/src/data/lessons/pastSimple.ts` (the full lesson and all 48 questions from `plan/samples/b1-05-past-simple.md` as typed data, with a twin for every question), `web/src/data/supervisor.ts` (sample results for the 3 students covering every step, with tries, typing stats, flags and sentences)
- Test: `web/src/data/data.test.ts`

**Interfaces:**
- Produces:
  - `Lesson = { id; title:[string,string]; sections: Section[]; exercises: Exercise[] }`
  - `Section = { id; title:[string,string]; blocks: Block[] }`
  - `Block = {t:"p",en,uz} | {t:"formula",rows:{form:"+"|"-"|"?",formula,example}[]} | {t:"example",en,uz,why:[string,string]} | {t:"table",head,rows} | {t:"diff",en:string[],uz:string[]} | {t:"mistake",wrong,right,why:[string,string]} | {t:"words",items:[string,string][]}`
  - `findDemoUser(code): {role:"student"|"supervisor"; name: string} | null`

- [ ] Write tests:
  - `pastSimple has 48 questions, each with accepted, why[en,uz], tr, hint`
  - `every Uzbek string has no plain ' inside oʻ/gʻ` (regex `/[og]'/i` finds nothing in uz fields)
  - `every twinId points to an existing question`
  - `findDemoUser("qd-supv")` returns supervisor (case-insensitive)
- [ ] Run → FAIL, fill in the data, run → PASS. Commit: `web: sample data and the Past Simple lesson`.

### Task 5b: Five more deep grammar lessons (B1 lessons 1, 2, 3, 4, 6)

The quality bar is `plan/samples/b1-05-past-simple.md`: the same sections, a formula for +/−/? with "What's the difference?", exceptions, English vs Uzbek, mistakes, a cheat sheet, Uzbek for everything, and 40+ questions with a hint, why (EN + UZ), translation and a twin. The owner read the sample and found all of it clear. Every new lesson must match it.

**Files:** Create `web/src/data/lessons/toBe.ts`, `presentSimple.ts`, `presentContinuous.ts`, `simpleVsContinuous.ts`, `pastContinuous.ts` (same `Lesson` type as Task 5), with a Markdown copy of each in `plan/samples/` for the owner to read. Units 1–6 of `web/src/data/b1.ts` get full words (25), the listening (the unit's BBC 6 Minute English MP3 and questions, from `app/data/b1.js`) and the writing task, with Uzbek prompts.

- [ ] Extend `data.test.ts` so the same checks as for pastSimple run on all 6 lessons, and each lesson only uses grammar from lessons up to itself (a per-lesson list of banned forms, e.g. lesson 1 has no `did`/`does`).
- [ ] Write the lessons one at a time and run the tests after each → PASS. Commit after each lesson: `web: lesson <n> <name>`.

### Task 6: Sign-in, home, levels, unit pages

**Files:** Create `web/src/app/page.tsx` (sign-in), `web/src/app/home/page.tsx`, `web/src/app/levels/page.tsx`, `web/src/app/b1/page.tsx` (18 units, review star every 3, units unlock one by one), `web/src/app/b1/[unit]/page.tsx` (4 steps, Grammar first, pass marks shown), `web/src/lib/session.ts`. Test: `web/e2e/flow.spec.ts`.

**Interfaces:** `session.ts` produces `signIn(code): Role|null`, `currentUser()`, `signOut()`. Supervisor codes go to `/supervisor`, student codes to `/home`. An unknown code shows "Code not found · Kod topilmadi".

- [ ] Write Playwright tests:
  - `student code → home greeting "Salom, Aziz"`
  - `supervisor code → /supervisor`
  - `bad code shows error`
  - `unit 6 locked shows reason in EN+UZ`
  - `unit 3 stays locked when unit 2 has every step passed except Writing`, and opens once Writing passes
  - `unit 4 stays locked until review test 1 is passed`
  - `typing the URL of a locked unit redirects to the B1 map with the reason`
  - `no overflow at 375` for each page
- [ ] Implement following the mockup's look (home: continue card, streak stars, level staircase). Run → PASS. Commit: `web: sign-in, home, levels and units`.

### Task 7: Grammar lesson page and practice page

**Files:** Create `web/src/app/b1/[unit]/grammar/page.tsx`, `web/src/components/lesson/*` (one renderer per `Block` type, a side-step menu that becomes a sticky strip on phones, a `UzToggle`, "Show all Uzbek", `Glossary` popover for tapped words), `web/src/app/b1/[unit]/practice/page.tsx`, `web/src/components/practice/*`. Test: `web/e2e/grammar.spec.ts`.

- [ ] Write Playwright tests:
  - `Oʻzbekcha toggle reveals uz text`
  - `Show all Uzbek opens every uz block`
  - `wrong once shows "Try again" and a hint but not the answer`
  - `wrong twice shows answer, why EN+UZ, translation`
  - `returned question says "Practice only"`
  - `results show % on first try and the 90% pass line`
  - `feedback box stacks at 375`
- [ ] Implement using the engine from Task 3, including the fixes from the spec's "Practice screen: fixes": visible ghost buttons, the progress bar on its own line, a lighter wrong-answer box, no duplicate translation line, and nothing hidden behind the nav. Save attempts through `store`. Run → PASS. Commit: `web: grammar lesson and practice`.

### Task 8: Words step with "make your own sentence"

**Files:** Create `web/src/lib/sentence.ts`, `web/src/app/b1/[unit]/words/page.tsx` (cards → 10-question quiz → 5 sentence tasks). Test: `web/src/lib/sentence.test.ts`, `web/e2e/words.spec.ts`.

**Interfaces:** Produces `checkSentence(sentence: string, word: { base: string; forms: string[] }, examples: string[]): { ok: boolean; reasons: ("missingWord"|"tooShort"|"copied")[] }`. Minimum 5 words. "Copied" means it matches an example after `normalize`.

- [ ] Write tests:
  - `"We went to Samarkand last summer"` with go/[go, goes, going, went, gone] → ok
  - `"I like it"` → tooShort and missingWord
  - an exact copy of the example → copied
- [ ] Implement, plus the page: paste blocked, the typing stats recorded (Task 9's `trackTyping`), and the sentences saved with status `pending` for the Supervisor. Run → PASS. Commit: `web: words step with own sentences`.

### Task 9: Listen and Writing steps with tracking

**Files:** Create `web/src/lib/typing.ts`, `web/src/lib/listening.ts`, `web/src/app/b1/[unit]/listen/page.tsx`, `web/src/app/b1/[unit]/writing/page.tsx`. Test: `web/src/lib/typing.test.ts`, `web/src/lib/listening.test.ts`.

**Interfaces:**
- `typingReport(stats: TypingStats, words: number): { ok: boolean; flags: string[]; line: string }`, where `TypingStats = { ms; keys; dels; big; maxBig; pastes; leaves; sittings; events: {t:number; text:string}[] }`. Port the thresholds from `app/index.html:925-934`: pastes > 0, big > 0, leaves ≥ 3, > 40 wpm after 0.5 min, ≥ 60 words with dels < 4% of words.
- `listenedPct(segments: [number,number][], duration: number): number`. Counts only time actually played. Seeking forward adds nothing.

- [ ] Write tests: each typing flag fires on its threshold and not just below it; `listenedPct` with one forward seek counts only the played parts; overlapping replays don't count twice.
- [ ] Implement, plus the pages: the listening questions open at 85%, and writing records `events` for the replay. Run → PASS. Commit: `web: listen and writing steps with checks`.

### Task 9b: Irregular verbs page (V1 · V2 · V3)

Owner's request: students must memorise V1/V2/V3, so the website needs a special page for them.

**Files:** Create `web/src/data/verbs.ts` (start from the 72 verbs in `app/data/grammar.js:578`, extend to about 150 common verbs; each has `[v1, v2, v3, uz]`, a `group`, a B1 example sentence with Uzbek, and a `level` A1–B2), `web/src/app/verbs/page.tsx`, `web/src/components/verbs/*`, `web/src/lib/verbs.ts`. Test: `web/src/lib/verbs.test.ts`, `web/e2e/verbs.spec.ts`.

**Interfaces:** Produces `verbGroup(v: Verb): "AAA"|"ABA"|"ABB"|"ABC"` (cut-cut-cut, come-came-come, buy-bought-bought, go-went-gone) and `verbDrill(verbs, ask: "v2"|"v3"|"both"): Question[]` (feeds the Task 3 engine, so two tries and "why" work here too).

The page has:
- an explanation of V1/V2/V3 in English and Uzbek (V2 = past simple, V3 = later lessons), in the same style as the Past Simple lesson
- the full table with search (English or Uzbek) and filters for group and level
- a learning mode that hides one column, like cards
- a drill that asks for V2, V3 or both, with saved progress of which verbs are learned

The Supervisor page shows "verbs learned: N / 150".

- [ ] Write tests:
  - `verbGroup(cut)=AAA`, `come=ABA`, `buy=ABB`, `go=ABC`
  - `every verb has v1,v2,v3,uz and no plain ' in uz`
  - `verbDrill("v2")` makes one question per verb with accepted including variants (`learned|learnt`, `was / were` → accepts was and were)
- [ ] Implement and run → PASS. Playwright: searching "bor" finds *go*, and the drill wrong-twice flow shows V1-V2-V3 in the why. Commit: `web: irregular verbs page`.

### Task 9c: Review tests and the "Units 1–6 checkpoint"

Owner's request: after the six units there must be a practice part where the student checks everything they learned.

**Files:** Create `web/src/lib/review.ts`, `web/src/app/b1/review/[n]/page.tsx`, `web/src/app/b1/checkpoint/page.tsx`. Test: `web/src/lib/review.test.ts`, `web/e2e/review.spec.ts`.

**Interfaces:** Produces `buildReview(units: number[], opts: { words: number; grammar: number; verbs: number }): Question[]`. It mixes questions from those units' words, grammar banks and irregular verbs, unseen first, and never uses grammar from a later lesson. The output feeds the Task 3 engine.

- **Review test 1** after unit 3 and **review test 2** after unit 6 (the existing rule: 12 word + 8 grammar questions, pass 90%). Each unlocks the next unit.
- **Units 1–6 checkpoint**, shown after review test 2 as a big star on the B1 map:
  - 40 mixed questions: 12 words, 18 grammar across lessons 1–6, 10 irregular verbs
  - a "Find the mistake" round mixing all six grammar topics
  - one short writing task (60–80 words) using 5 words from units 1–6, with the same typing checks
  - results by topic ("To be 95% · Past simple 70% …") and a "Practise my weak topics" button that builds a new round from the weakest topics
  - the Supervisor sees the checkpoint result and the weak topics
- [ ] Write tests: `buildReview([1,2,3],…)` uses no lesson-4+ grammar; the counts match the options; `weakTopics(attempts)` returns topics below 80%, lowest first.
- [ ] Implement and run → PASS. Playwright: the checkpoint is locked until review 2 is passed, then shows results by topic. Commit: `web: review tests and units 1–6 checkpoint`.

### Task 10: Supervisor page

**Files:** Create `web/src/app/supervisor/page.tsx`, `web/src/components/supervisor/*` (student switcher, units × steps table with score, try tag and ⚠️, a detail drawer per cell, a "Needs checking" list with "Checked, OK", a typing replay player, sentence ✅/❌ with a comment). Test: `web/e2e/supervisor.spec.ts`.

- [ ] Write Playwright tests:
  - `cell shows "try 2" tag for a second-try pass`
  - `writing cell with paste flag shows ⚠️ and appears in Needs checking`
  - `ticking Checked removes it from the list`
  - `sentence ✅ marks it approved`
  - `typing replay plays text to the end`
  - `student code cannot open /supervisor` (redirects to /home)
- [ ] Implement with data from `supervisor.ts` and the store (ticks and ✅/❌ are saved). Run → PASS. Commit: `web: supervisor page`.

### Task 11: Final check

- [ ] Run `npm --prefix web test` and `npx --prefix web playwright test` → all pass. Run `npm --prefix web run build` → succeeds.
- [ ] Click through every screen in the browser at 1366×860 and 375×812, light and dark. Fix anything strange.
- [ ] Commit: `web: demo complete`. Report to the owner with screenshots. Deploying to Vercel waits for the owner's OK.
