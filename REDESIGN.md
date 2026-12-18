# VocabApp redesign — requirements and decisions

The single list of everything we agreed on. Nothing gets built that isn't here, and nothing here is
decided until it's marked **Decided**. Open questions are answered by the team, not assumed.

Status: `Open` (needs a decision) · `Decided` (ready to build) · `In progress` · `Done`

---

## What's next (updated 2026-12-17)

The Play redesign (3P) is finished. What's left, in the proposed order:

1. ~~**Recovery codes (3.16a).**~~ Done 2026-12-17.
2. ~~**Finish the lessons (5.9).**~~ Done 2026-12-17. All 20 Biomedical and Industrial Engineering courses have
   lessons, one per syllabus week (midterm and presentation weeks skipped): 13–14 per course, all passing
   `scripts/check-lessons.js`.
3. ~~**Study mode (3.18).**~~ Skipped 2026-12-17: the user decided not to build it.
4. ~~**Flashcards (5.4).**~~ Done 2026-12-17 (replaces study mode, which was skipped). A Flashcards button next to
   "Quiz this course" on every course page and in every Saved folder.
5. ~~**Profile, the rest of 3.16 and 3.14.**~~ Done 2026-12-18 (3.16b–f): levels, avatar colors and icons, frames,
   name colors, win effects, badges, the Store, and one Settings page. Looks show in Ranks, the sidebar, friends
   rooms, game seats and results; bots get a plain look with a level near the humans'.

Many rows below say **Decided** but were built in builds 1–3 and the Build status notes; their status column
wasn't updated. Rows that are really still to do are the ones in this list.

## Build status

**Build 1 (2026-12-03), ready to try:** new Svelte app shell (glass sidebar / phone tab bar, page transitions,
placeholders while loading, cached pages), Home with Play now, Play list, Quiz setup and the new Quiz,
Learn (course list + unlocking), Ranks (today / week / all time / streaks), Settings (theme), Profile (sign in /
create account). Server: Quiz rules, multi-tab live connection, body-size fix, faster rank query, daily XP.

Defaults used in build 1 (easy to change): Quiz without a difficulty mixes A, B and C words evenly; hints cost
no coins, only points; Quiz coins = score ÷ 10, XP = score.

Not in build 1: Card challenge, Matching, Mnemonics, study mode, lessons, word search (⌘K),
onboarding by major, recovery codes, profile customization.

**Build 1.1 (2026-12-04), after the first test:** one hint only (remove an option, −10 at once, up to 2 per
question); Quiz asks both ways (word → meaning and meaning → word); saved words in folders with a split Save
button in the Quiz answer panel; Saved words page under Learn. Defaults used: in "Both ways" exactly half the
questions go each way; the running score can go below 0 during a quiz, but coins and XP never do; the Save
button appears after answering (saving before would give the answer away); a new user's first Save makes a
folder called "Saved words"; at most 50 folders, names up to 40 characters. The Save menu has no "Manage folders"
link (it left the quiz); folders are managed from Learn → Saved words.

**Build 1.2 (2026-12-04), Learn lessons pilot, to review:** 5 full lessons, one per course: Calculus → The
derivative (week 4), Computer Programming → The for loop (week 6, C++), Physics → Newton's second law (week 2,
with a Python Euler simulation), Linear Algebra → Matrix multiplication (week 3, NumPy), Discrete Math → Proof by
induction (week 4). Learn → a course shows its lessons by syllabus week with progress; a lesson shows the reading
(Markdown, KaTeX math, code blocks), then "Check yourself". Defaults used: only the first answer to each question
counts; a right first answer gives +10 XP and +2 coins; the right answer and "Why" show after answering; lesson
code (and KaTeX) loads only when a lesson opens, so the app still starts fast.

**Build 1.3 (2026-12-04), after testing the pilot:** every lesson ends with a final test of 10 theory and problem
questions; passing it finishes the lesson, and course progress (course page and Learn list) counts finished lessons
only. The test can be taken right after the lesson or from the course page (a check mark when passed, otherwise a
"Take test" button). A Quiz opened from a course returns there (back link, leaving, end screen). Lesson rows are
separate cards, so the whole card lifts on hover. Defaults used: pass mark 8 of 10; questions and options are
shuffled on every attempt; answers are checked when the test is handed in, then every answer is shown with the
right one and why; retakes any time, the best score is kept; the first pass gives +50 XP and +10 coins; leaving a
test midway asks first (close, Escape, back button) and the attempt doesn't count. Courses without lessons show
"Lessons coming soon" instead of a progress bar.

**Build 1.4 (2026-12-04), tests that can't be memorized:** each final test is 6 problems with new numbers on
every attempt plus 4 theory questions drawn from a pool of about 10, in a shuffled order with shuffled options.
The answers and the "Why" stay visible after each attempt (with that attempt's numbers), so a failed test still
teaches, but remembering "the answer was C" doesn't help on a retake. Wrong options in problems are typical
mistakes (the value instead of the slope, forgetting to divide, rows and columns swapped, ...).

**Build 1.5 (2026-12-04):** test questions audited so each one can be answered from its own lesson: questions
on things the lessons never taught were cut (break/continue, transpose, identity matrix, strong induction, rules
for $ax^2$, ...), and two loop topics that belong to the same syllabus week were added to the For loop lesson
(counting down / other steps, nested loops), plus one sentence on a derivative's units. The Quiz counts XP
directly (no separate "points"): the bar, word values, bonus and hint cost are all in XP; the end screen shows XP
earned, correct answers and coins. Learn's course list: hovered rows are rounded and stay inside the card.

**Build 1.6 (2026-12-04), Calculus for Engineers complete, to review:** 14 lessons, one per lecture week of the
syllabus (week 15 is review, no lesson): functions, limits, continuity, the derivative, differentiation rules,
implicit differentiation and related rates, what derivatives tell about a graph, optimization and L'Hôpital,
linear approximation and Newton's method, antiderivatives and the definite integral, the Fundamental Theorem,
integration techniques, areas/volumes/work, numerical integration with improper integrals and Taylor
polynomials. Dense weeks (5, 7, 10–14) use the hard tier, shown as "Full lesson"; the rest show as "Quick lesson". Each lesson has 6–7 problem templates with new numbers
on every attempt and 7–10 theory questions; every question is answerable from that lesson and earlier ones, and
where a step is needed (e.g. ∫cos kx) the lesson shows it. Fractions in test answers now print full size.

**Build 1.7 (2026-12-04), Physics core and Computer Programming, to review:** Physics gets the 10 weekly topics
all three majors share (5.8a): units and motion, Newton's laws (the pilot lesson, now with friction and the three
laws), energy and momentum, oscillations, waves and sound, thermodynamics, heat transfer, electrostatics,
circuits, magnetism and induction. Computer Programming (C++) gets all 14 lecture weeks of the real syllabus,
from "Programs, languages and C++" to "Classes and objects"; the pilot For loop lesson became "Loops: for, while
and do-while" (adds while, do-while, break and continue). Same test rules as Calculus: new numbers on every
attempt, every question answerable from the lesson and earlier ones.

**Build 1.8 (2026-12-04), majors and per-major Physics, to review:** every account now has a major (Computer
Science, Biomedical Engineering or Industrial Engineering; 5.8b). The Physics page asks for it once, and Settings can
change it at any time without losing progress. Each major sees its own Physics plan with its own week numbers:
CS 16 lessons (adds Maxwell's equations and transmission lines, semiconductors, diodes and MOSFETs, CMOS logic,
timing and power, statistical mechanics), BE 15 (adds torque and statics, elasticity, two fluids lessons, optics),
IE 14 (adds torque and statics, rotational motion, the two fluids lessons). Lesson files mark this with
`majors:` and `weeks:` lines in their header.

**Build 1.9 (2026-12-04), Linear Algebra, to review:** the first Year 1 semester 2 course, shared by every major,
gets all 14 syllabus weeks: vectors, linear systems, matrix algebra (the pilot, now also covering transpose, identity
and $A\mathbf{x}$ as a combination of columns), inverses and LU, determinants, vector spaces, basis and dimension,
rank and null space, linear transformations, orthogonality, least squares, eigenvalues, diagonalisation (Markov
chains, PageRank) and the SVD. Same test rules as the other courses.

**Build 1.10 (2026-12-04), Object-Oriented Programming, to review:** the Year 1 semester 2 C++ course, shared by
every major, gets all 14 syllabus weeks: procedural to OOP, classes and header/source files, constructors and
destructors, encapsulation (invariants, const, static, friend), operator overloading, dynamic memory and the Rule of
Three, composition and UML, inheritance, polymorphism and virtual functions, abstract classes and interfaces,
templates, the STL, exceptions with RAII and smart pointers, and SOLID with the Singleton, Factory and Observer
patterns. Most test problems are code-tracing questions with templated numbers ("what does this print?"); weeks 3,
6, 9 and 12 are hard lessons.

**Build 1.11 (2026-12-04), Introduction to Computing, AI and Professional Ethics, to review:** 14 weeks. The
computing half covers history, data representation (binary, hex, two's complement, ASCII, image and sound sizes),
hardware, operating systems, networks and computational thinking. The AI half covers search and minimax, machine
learning (confusion matrix, overfitting) and neural networks. The ethics half covers frameworks and the ACM/IEEE codes,
privacy (GDPR, Uzbekistan's personal data law), bias and fairness metrics, intellectual property and cybercrime, and
the EU AI Act. Ethics lessons use scenario problems ("which principle, which framework") with rotating options.

**Build 1.12 (2026-12-04), Discrete Mathematics, to review:** the first Year 2 course now has all 14 weeks around the
pilot induction lesson: propositional and predicate logic, proof methods, sets, functions (with Big-O), relations,
counting (sum/product rules, permutations, combinations, pigeonhole, inclusion–exclusion), discrete probability
(with Bayes), recurrences (characteristic equation, master theorem), graphs, trees, and number theory with RSA.

**Build 1.13 (2026-12-04), Data Structures and Algorithm Analysis, to review:** 14 weeks with C++ examples: Big-O and
amortised analysis, dynamic arrays, linked lists, stacks and queues, recursion, elementary and efficient sorting,
hashing, BSTs, balanced trees (AVL, red-black, B-trees), heaps, BFS/DFS and topological sort, shortest paths and MSTs
(Dijkstra, Bellman-Ford, Prim, Kruskal), and design strategies (divide and conquer, greedy, dynamic programming).

**Build 1.14 (2026-12-04), Database Systems, to review:** 14 weeks: files vs DBMS, ER modelling, the relational model
and keys, relational algebra, SQL (basics, joins and aggregation, subqueries, views, triggers), functional dependencies,
normalisation to BCNF, storage and B+ tree/hash indexes, query plans and join costs, transactions and serialisability,
locking/2PL/deadlocks/WAL recovery, and NoSQL, security and SQL injection.

**Build 1.15 (2026-12-04), Probability and Statistics, to review:** 14 weeks: descriptive statistics, probability axioms,
conditional probability and Bayes, discrete random variables and distributions (binomial, geometric, Poisson),
continuous distributions (uniform, exponential, normal), joint distributions and correlation, LLN and CLT, estimation
and MLE, confidence intervals (z, t, bootstrap), hypothesis tests, chi-square/ANOVA/A-B tests, linear regression, and
simulation with an introduction to Bayesian inference.

**Build 1.16 (2026-12-04), Software Engineering, to review:** 14 weeks: the software crisis and lifecycle, process
models (waterfall, Scrum, Kanban), requirements and user stories, UML modelling, architecture styles and REST, SOLID and
design patterns, Git collaboration, project proposals and scheduling, unit testing and TDD, integration testing, test
doubles and coverage, CI/CD and Docker, code quality and refactoring, project management (PERT, velocity, risk, earned
value), and deployment, maintenance and security.

**Build 1.17 (2026-12-05), Machine Learning and NLP, to review:** 14 weeks: the ML workflow and scikit-learn, linear
regression and gradient descent, logistic regression and k-NN, evaluation (cross-validation, precision/recall/F1, ROC),
trees, random forests and boosting, k-means/hierarchical clustering and PCA, neural networks and backpropagation,
overfitting and regularisation, text preprocessing and edit distance, bag-of-words/TF-IDF/Naive Bayes/n-grams, word
embeddings, RNNs/LSTMs and BIO tagging, attention and transformers, and LLM applications (prompting, RAG, evaluation,
ethics). The syllabus's midterm week became the overfitting and regularisation lesson.

**Build 1.18 (2026-12-05), Computer Organization and Architecture, to review:** 14 weeks: binary, two's complement
and IEEE 754, Boolean algebra and K-maps, adders/muxes/decoders/ALU, latches, flip-flops, counters, timing and FSMs,
Verilog, the RISC-V ISA and formats, assembly (branches, loops, arrays), procedures and the stack, performance (CPI,
Amdahl's law), the single-cycle datapath and control, pipelining and hazards, caches and AMAT, virtual memory and the
TLB, and I/O (polling, interrupts, DMA) with multicore and GPUs.

**Build 1.19 (2026-12-05), SQL and Data Modelling, to review:** 14 weeks: ER modelling and normal forms recap, outer
joins, self-joins, correlated subqueries and anti-joins, CTEs and recursive CTEs, window functions (ranking, running
totals, LAG/LEAD), stored procedures, functions and triggers, constraints, privileges and SQL injection, performance
tuning (pages, B-tree and composite indexes, plans, join algorithms, partitioning), OLTP vs OLAP and column stores,
Kimball dimensional modelling (grain, star vs snowflake, SCD types), cloud warehouses, ETL/ELT pipelines, data
quality and governance, and NoSQL with data lakes and lakehouses. The syllabus's midterm week became the analytical
SQL lesson (CASE, conditional aggregation, ROLLUP, CUBE, GROUPING SETS, pivoting).

**Build 1.20 (2026-12-06), Theory of Automata, to review:** 14 weeks following Sipser: alphabets, strings, languages
and proof techniques, DFAs and the product construction, NFAs, ε-closure and the subset construction, regular
expressions (Thompson construction, state elimination), closure properties and DFA minimisation, the pumping lemma,
context-free grammars and ambiguity, PDAs and DPDAs, the CFL pumping lemma, CFL closure and CYK, Turing machines
and their variants, the Church–Turing thesis, universal TMs and enumerators, decidability and the halting problem,
and reductions, Rice's theorem, P, NP and NP-completeness. The syllabus's midterm week became a full Chomsky normal
form lesson (grammar simplification, CNF conversion, Greibach normal form).

**Build 2 (2026-12-06), Card challenge, to review:** Play → Card challenge is playable. Setup has two steps: the game
(Classic or Blitz), then who to play with (random players, friends with a 4-letter room code, or bots). There is no
topic step, because cards come from words you studied recently (3.4b). Built as agreed in 3.4–3.4n and 4.1–4.4:
- 4 seats, with bots tuned to the humans' accuracy per word level.
- Classic: 3 rounds; each round deals 3 word cards and 1 power card, and each player throws 3. That makes 36
  questions with 4 players, 12 s each.
- Powers: Twin, Duel, Lightning, Steal and Safe throw.
- Scoring: 30/20/10 for answers.
- Matchmaking: the skill window widens while you wait, bots fill empty seats after 10 s, and a Skip button starts
  right away.
- Table, in the v3 preview's style (green felt; vertical side fans on wide screens):
  - phones: opponents in a row at the top with scores under their cards;
  - wide screens: a scoreboard that reorders as scores change;
  - your hand slides down when you answer;
  - throwing: hover-and-click with a mouse, two taps on touch.
- Leaving mid-game asks first.

Changed on 2026-12-08 after review (now Decided, see 3.4a, 3.4d, 3.4g, 3.4o):
- Right answers get 30/20/10 by order plus 5 / 10 / 15 on A / B / C cards. When nobody knows a card, the thrower
  gets 10 / 20 / 30. Words without a level count as B.
- Powers stay small, so knowledge decides the game: Duel ±10, Steal takes 20 from each player who misses (changed from "10 from the leader"), Safe throw +5.
- Blitz is 4 words in total.
- XP = score + 40 / 30 / 20 / 10 for places 1–4.
- 3.4i was removed; Classic follows 3.4f2.

Changed on 2026-12-08 after more review (now Decided, see 3.4b, 3.4p, 3.4q):
- The table looks bigger: cards and seats scale with the screen. On phones and tablets a scoreboard pop-up opens from
  the top bar.
- Words no longer repeat from game to game. Words met at the table are remembered (the last 400 per player) and
  dealt last.
- Random players always get general words, so matchmaking doesn't depend on anyone's courses. Against bots, or
  with friends (the host picks), a third setup step "Words from" picks general topics or your courses, like the
  Quiz. Each topic and course shows "mastered / total" in green.
- Words you haven't mastered are dealt first. If the pick has too few of them left for one game (12 in Classic,
  4 in Blitz), the game can still be played but gives no coins or XP. Setup, the room and the results say so.

Defaults still in use (easy to change):
- Twin throws 2 cards in one turn, so with Twin all 4 cards of a round get played.
- The thrower sees the word; everyone else sees the meaning and picks the word.
- Skill for matchmaking = rating + a nudge for answer accuracy. The window starts at ±100 and grows 40 per second.
- Coins = XP ÷ 10. Rating changes only when two or more people played. Bot games give full XP. Leaving gives
  nothing, and the server plays your cards.
- Time to pick a card is 15 s, then one is thrown for you.

**Build 3a (2026-12-08), Matching, to review:** Play → Matching is playable. Setup: play alone, with random
players, with friends (room code) or with bots, then "Words from" (random players always get general words). Built as
decided for 3.5:
- 10 word–meaning pairs and 90 s for everyone. With others, each player has their own board with the same 10 pairs
  and sees the others' progress live.
- Pick a word then its meaning (or the other way round). Right = 10 / 20 / 30 for A / B / C words (no level = B).
  Wrong = no points lost; only the word locks (it can't score any more), and the meaning stays on the board.
- Time bonus = seconds left × 1, only with at least 7 of 10 matched.
- XP: alone = score; with others = score + 40 / 30 / 20 / 10 by place. Coins = XP ÷ 10. Same replay rule per
  player as Card challenge. The results list every pair (matched, wrong, missed).
- Under the hood, Card challenge and Matching now share one room / matchmaking / word-source system, so a player can
  be in only one game at a time, and room codes only work for their own game.

Defaults used in Matching (easy to change): a 3 s countdown before the board opens; ties go to whoever finished
first; bots try every 3.5–8.5 s. Next: Mnemonics (3.6), then the BE/IE courses.

**Build 3b (2026-12-09), Mnemonics, to review:** Play → Mnemonics is playable. Setup: the mode (Standard or Advanced),
then who to play with (alone, random players, friends, bots), then "Words from". Built as decided for 3.6:
- Standard: 10 words, 45 s to study, 4 choices; level mix A1 3%, A2 24%, B1 24%, B2 24%, C1 22%, C2 3%.
  Advanced: 13 words, 60 s, 5 choices; A2 4%, B1 28%, B2 30%, C1 28%, C2 10%. Words nobody in the room has
  mastered come first. Course words have no level mix (they may have no level) and are topped up with general words.
- Study: cards on wide screens, a list on phones, examples on request. "I'm ready" starts your recall early; when the
  study time ends, everyone still studying starts. Others show as chips: still studying, 3 of 10, done.
- Recall: a meaning and the studied words to pick from (same part of speech first), 12 s each, keys 1–5 work.
  No answer = wrong. Right / wrong shows for 0.9 s; the next question's time starts when it appears.
- Points: 10 / 20 / 30 for A / B / C plus +10 under 4 s, +5 under 8 s. Most right answers wins; on a tie, the lower
  total answer time (unanswered questions count 12 s). XP and coins as in Matching. Results list every word with
  what you picked.

Defaults used in Mnemonics (easy to change): the speed-bonus steps above; a 3 s countdown before study; bots start
recalling after 55–100% of the study time and answer in 1.8–9.5 s.

**Biomedical and Industrial Engineering libraries (2026-12-09), to review:** all 20 courses of the two majors
that Computer Science doesn't share now have a word library (5.9), so the games, Quiz and search work for every
major: 1,160 words in total, 54–62 per course, each with a part of speech, a definition and an example, taken from
the syllabus weeks. They live in data/libraries/<course>.tsv (one tab-separated row per word) and load next to
data/words.json, with ids that stay the same when files change. `corepack pnpm check:libraries` checks every file:
size, duplicates, part of speech, definitions that give the word away (the same stem test the Quiz uses),
examples that use the word, and that the course is in data/subjects.txt and data/curricula.txt. Sign-up asks for
the major after the name (3.13) and offers that major's first-year courses; Learn shows "Your courses", then
"Unlock more" for your major by year and semester (electives marked), then the other majors' courses collapsed
(5.9a). Every one of these courses now has its lessons too (2026-12-17).

**Look (2026-12-09): liquid glass removed.** The sidebar, tab bar, game top bars, start bars, menus, dialogs and
toasts are plain solid panels; the color wash behind the page and the lens effect are gone. Cards (Play's games,
Settings' appearance options, Home, Learn, lessons) only lift on hover, with no sheen. Glass stays only on small
rounded pills: the coins and search pills, the small buttons (Learn's Quiz and unlock, Take test, folder Create /
Save / Cancel), Home's Review, New folder and the bottom "Quiz this course". Other buttons are flat: solid blue for
main actions, a gray fill otherwise. Mnemonics' "I'm ready" is a plain floating button.

**Look (2026-12-09): less "generated" look.** Icons are Lucide (one stroke set, via lib/Icon.svelte). Every icon
tile is a soft tint of one fixed color (`.tile t-blue/orange/green/purple/gold/red/pink`, or `.gray`); no gradients
or glows anywhere (Home's Play now is solid blue, avatars solid, rank medals tinted). Lists of the same kind are
one container with hairline rows (`.group` / `.g-row`) instead of a card each: Play's games, setup choices, a
course's lessons (week labels inside the list), Home's Play / Learn links. Home's goal and its three numbers share
one card. Dropped: Play's subtitle, "Quiz" kicker, Home's subtitle, setup step numbers, game "who" pills (now plain
text), Card challenge's extra meta line.

**Account form (2026-12-08):** Create account checks the username 300 ms after the last key and shows a green ✓
("Available") or a red ✕ with the reason (taken, or not 3–20 letters, numbers or _). The eye button shows or hides the
password, and the password must be typed twice. Create account stays disabled until all three are fine. Display
name has its own row on Profile (guests and accounts) and can be changed at any time.

**Pencil cursor (2026-12-08):** On the Quiz, Card challenge and Matching boards, a mouse pointer becomes a pencil
with four wooden tiles, W O R D (no point numbers), trailing behind it one after another. Menus and forms keep the
normal cursor. Touch screens don't get it; with "reduce motion" on, the tiles follow without the delay.

**Words at your level, and vocabulary size (2026-12-08):** 69% of general words are C2, and Card challenge and
Matching used to pick them at random. Now general words in Quiz, Card challenge and Matching follow the player:
60% at their level (the hardest level they know at least 70% of), 20% one easier, 20% one harder. Players with
fewer than 20 answered words get an even A/B/C mix. Course words are unchanged. Profile has a "Your vocabulary"
card: each level's known share × its size in the dictionary, summed, shown with a 90% range and a bar per level.
It shows after 50 answered words, is saved on the user and on the device with its date, and Update gets a fresh
one at most once a day.

**Hover glass, and the full Open English WordNet (2026-12-08):** Cards you can press (outside the game boards)
lift on hover, their rim catches the light and a soft sheen follows the pointer; the coins at the top right do the
same. Profile no longer repeats the coins (they're always at the top right). The dictionary now also has the
42,605 one-word entries of Open English WordNet 2025 (the newest edition) that the word list didn't have, with
their definitions (scripts/import-oewn.js → data/oewn-extra.json). They have no level, so they are in search, word
pages and saved words but never dealt in games. The vocabulary estimate counts them as a "Rare" row, guessed at
half the player's C2 rate. Search skips texts that are too different for a typo before measuring edit distance,
so it got faster despite the bigger list.

**New icons and logo (2026-12-08):** Matching's icon is two columns of word blocks joined by lines; Card challenge's
is two fanned playing cards. The logo is two fanned word cards on blue, the front one with a serif V
(web/public/logo.svg), used in the sidebar, on Welcome, as the browser-tab icon and as the phone home-screen icon
(apple-touch-icon.png, 180 px, rendered from the same SVG).

**Search is back (2026-12-08):** A search dialog (components/Search.svelte) over the whole 70,000-word dictionary.
Open it from the round search button next to the coins (on hover it stretches to show "Search Ctrl K"), Ctrl/⌘ + K,
or "/". It opens with a short drop-and-grow (transform and opacity only) as one solid panel. Exact matches come first, with similar words (typos too) behind a "Show N similar" toggle; with no exact
match the similar words show right away. Wide screens show the list on the left and the word card on the right
(definitions, examples, level, course, Save, whose folder menu floats above the dialog so it's never cut off); on
phones the list and the card are two screens that glide sideways, like Matching's columns (tap a word, the Results
link, or swipe).
Words from courses the player hasn't unlocked show a lock and a link to Learn. Search is off during games and
lesson tests, so it can't be used to look up answers.

## 1. Look and feel

| # | Requirement | Status |
|---|---|---|
| 1.1 | Clean, minimal, calm, flat, lots of white space, as beautiful as Apple's design | Decided |
| 1.2 | ~~Liquid-glass style blur on bars, sheets and dialogs~~ Replaced 2026-12-09 by 1.8 | Changed |
| 1.3 | Smooth, satisfying animations everywhere (page changes, cards, sheets, buttons) | Decided |
| 1.4 | Works smoothly on phones, not just "fits" | Decided |
| 1.5 | Tabs switch instantly; content shows placeholder shapes while loading, never a frozen screen | Decided |
| 1.6 | Navigation as in the first preview, and intuitive: sidebar on desktop (Home, Play, Learn, Ranks), bottom tab bar on phones | Decided |
| 1.7 | ~~Liquid glass, like Apple's: a mostly clear body (light blur), a thick bright bevelled rim, a soft inner glow, and a lens that bends what is behind it near the edges (Chrome-based browsers only; others get the same glass without bending). Used on the floating layer (sidebar and phone tab bar, both floating; quiz top bar, Start bar, menus, dropdowns, dialogs, toasts) and on controls (buttons, chips, the selected segment; blue ones are tinted glass). Cards and page content stay solid. Faint color wash in the page background. With "reduce transparency" on, glass turns solid~~ Replaced 2026-12-09 by 1.8 | Changed |
| 1.8 | No liquid glass and no gradients. Bars, menus, dialogs and cards are plain solid panels. Glass stays only on the small round pills (coins, search, small buttons), which all share the coins pill's hover (a light that follows the pointer, a brighter rim, a small grow). Icons are Lucide; icon tiles are soft tints of fixed colors. Lists of one kind are one container with hairline rows; cards only for real objects | Done |

## 2. Home

| # | Requirement | Status |
|---|---|---|
| 2.1 | Play instantly with no setup: one big "Play now" button | Decided |
| 2.2 | "Play now" starts Quiz (single player: no waiting for others, no forced bots) | Decided |
| 2.3 | Not crammed: only what matters on one screen | Decided |
| 2.4 | A search bar under the greeting, so new players find word search (it opens the same search as the button and Ctrl/⌘ K) | Done (2026-12-17) |

## 3. Games and play setup

| # | Requirement | Status |
|---|---|---|
| 3.1 | No single "Game → Opponents → Topics" screen for every game. Each game gets only the options that make sense for it, shown step by step | Decided |
| 3.2 | Not every game is multiplayer | Decided |
| 3.3 | Quiz (was "Quiz race"): single player only | Decided |
| 3.4 | Card challenge: the multiplayer game (friends, random, bots) | Decided |
| 3.4a | Risk cards: every card shows its difficulty; a hard card earns the thrower more if nobody knows it, and gives the others more if they do. Right answers get +5 / +10 / +15 on A / B / C cards on top of 30/20/10; nobody knows it → thrower gets 10 / 20 / 30 | Decided |
| 3.4b | Words: random players always get general words (so anyone can be matched). Against bots, or with friends (the host picks), the player picks general topics or their courses, like the Quiz (nothing ticked = all). Each topic/course shows "mastered / total" (app-wide mastery) in green. Unmastered words are dealt first, words already met at the table last | Decided |
| 3.4p | Replays: if a pick has fewer unmastered words than one game needs (12 in Classic, 4 in Blitz), the game can be played but gives no coins or XP, so known words can't be farmed. Setup, the friends room and the results say so | Decided |
| 3.4q | Bots and friends setup has only the word source and topics/courses (no difficulty or part-of-speech filters); difficulty stays mixed because A/B/C levels matter for scoring | Decided |
| 3.4c | Power cards: the power is printed on some word cards themselves (no separate power to pick, no second card choice). Not Double, Shield or Peek | Decided |
| 3.4d | Powers, kept small so knowledge decides the game: Twin (throw 2 cards at once; changed 2026-12-18: only players right on both score, points for the second word, and each player who misses either gives the thrower +10; the second card can't be a Duel), Duel (pick one opponent; only they answer; miss → thrower +10, right → they +10), Lightning (half answer time, 6 s), Steal (thrower takes 20 from each player who misses the word, on top of the usual points; nobody drops below 0; was "10 from the leader"), Safe throw (thrower gets +5 even if someone knows it) | Decided |
| 3.4e | Power cards are rare, so the game stays fair and balanced | Decided |
| 3.4f | Classic has 3 rounds; every player gets 1 power card per round (4 players × 3 rounds = 12 power cards) | Decided |
| 3.4f2 | Each round, every player is dealt a new hand of 4 cards (3 regular + 1 power) and throws 3 of them; the 4th is discarded. 3 rounds → 9 throws per player (36 questions with 4 players) | Decided |
| 3.4f3 | Every card shows its word level when the data has one, power cards included | Decided |
| 3.4f4 | Game length of about 9–11 minutes with 4 players is OK. 12 s per question | Decided |
| 3.4k | Skill-based matchmaking for random players, so beginners don't meet pros. Skill is built from game data: rating, win/loss history, recent games, accuracy by word level, streak. Bots that fill seats play at the player's level | Decided |
| 3.4l | Matchmaking starts with a narrow skill range and widens it the longer you wait; after 10 s, empty seats are filled with bots | Decided |
| 3.4m | "Skip" button during matchmaking: if some players were already found, start with them; if none, start right away against 3 bots | Decided |
| 3.4n | Multiplayer games always have 4 seats. Empty seats are filled with bots tuned to the humans' performance: one human → bots at their level; two humans of different levels → bots set to match both (between their levels); equal-level humans that fill the table play alone | Decided |
| 3.4g | Blitz: nobody throws. The server picks the same 4 words for all players (4 words in the whole game) and everyone answers them on equal terms | Decided |
| 3.4h | Blitz: 10 s per question (fast-paced); first right answer 30, second 20, third 10 | Decided |
| 3.4o | Card challenge XP = game score + a place bonus of 40 / 30 / 20 / 10 for 1st–4th; coins = XP ÷ 10 | Decided |
| 3.5 | Matching: alone or with others (up to 4). With others, everyone gets the same 10 pairs on their own board at the same time and sees the others' progress live (changed 2026-12-08; was one shared board) | Decided |
| 3.5a | Matching always uses 10 pairs (changed 2026-12-08; was 13); not changeable | Decided |
| 3.5b | Matching time: 90 s for everyone, alone or with others | Decided |
| 3.5c | Matching scoring: each pair 10 / 20 / 30 by level (A / B / C; no level counts as B). A wrong try costs no points (changed 2026-12-08: the 7-of-10 rule for the time bonus already stops guessing) but locks that word for you (only the word: the meaning you picked stays on the board, so one mistake never removes two options). Time bonus: seconds left × 1 when you finish, only if you matched at least 7 of the 10 pairs. Most points wins | Decided |
| 3.5d | Matching opponents and words, same as Card challenge: random players (general words, skill matchmaking, bots after 10 s), friends with a room code (the host picks the words) or bots; alone or with bots/friends, pick general topics or your courses with "mastered / total". The no-coins replay rule (3.4p) applies per player: only a player who has mastered nearly all of the pick (fewer than 10 unmastered words) gets no coins or XP | Decided |
| 3.5e | Matching rewards: alone, XP = score; with others, XP = score + 40 / 30 / 20 / 10 place bonus. Coins = XP ÷ 10. Rating only for games with 2+ people | Decided |
| 3.6 | Mnemonics: two modes, and matchmaking keeps them apart. Standard: 10 words, 45 s to study, mostly A2–C1 (A1 and C2 rare), 4 choices. Advanced: 13 words, 60 s, mostly B1–C1 (C2 uncommon, A2 rare), 5 choices. Study shows the words as cards (word, level, part of speech, meaning; examples on request) on wide screens and as a list on phones; move freely between them until time is up | Decided |
| 3.6a | When time is up, each player takes their own recall on those words (not shared, not in lockstep; anyone can finish early). A meaning is shown, pick its word from the studied words. 12 s per word. 10 / 20 / 30 by level plus a speed bonus. Most correct answers wins | Decided |
| 3.6b | Mnemonics: alone or with up to 4 players; on a tie, the lower total answer time wins. Others show as a "still studying" row while you study | Decided |
| 3.7 | Topic is optional: "General words" (the dictionary) must be playable, not only course words | Decided |
| 3.8 | Topics not hard-coded; player picks from all their courses | Decided |
| 3.9 | General words difficulty: Easy = A1–B1, Medium = B1–C1, Hard = B2–C2 | Decided |

| 3.10 | Quiz: 10 questions, 12 s each, multiple choice | Decided |
| 3.10a | Quiz filters: words from General words (topics) or My courses, then a dropdown with checkboxes to tick several topics or courses (none ticked = all); difficulty; parts of speech as toggle chips, several allowed (none = all, mixed). No "Any" chip | Decided |
| 3.10b | Quiz scoring depends on word level: A1–A2 = 10, B1–B2 = 20, C1–C2 = 30. A wrong answer scores 0, nothing subtracted | Decided |
| 3.10d | Quiz hint: only "Remove an option". Each use removes one wrong option and costs 10 points straight away, even if the answer is then wrong; at most 2 per question (−20). No "first letter" hint (it gave the answer away) | Decided |
| 3.10e | Quiz asks both ways: show a word and pick its meaning, or show a meaning and pick the word. The server decides (half each, random order); there is no setting for it (fewer choices is better) | Decided |
| 3.10g | Quiz wrong options, SAT style: only from the chosen topics/courses. Same part of speech as the answer when the chosen words have enough of it (15+); in a small set, other parts of speech are allowed so the same few words don't repeat. Close in level (and in length for meanings), never another form of the answer word, and words already used as wrong options in this quiz are picked last | Decided |
| 3.10i | Leaving a quiz in the middle (close button, Escape or the browser back button) asks first: "Leave this quiz?", saying it won't count (no points, coins or XP). Keep playing is the default button. Closing or reloading the tab mid-quiz shows the browser's own warning | Decided |
| 3.10j | One currency in games: the Quiz counts XP (no "points"). Hints cost XP; the running total may dip below 0 during a quiz, but a quiz never takes XP away (the end screen says so). Coins = XP ÷ 10 | Decided |
| 3.10h | No giveaway questions: a meaning that contains the word or a close form of it (e.g. "of or relating to rhetoric" for *rhetorical*) is never used. Another meaning of the word is used instead; if every meaning gives it away, the word is left out of the Quiz | Decided |
| 3.10f | Saved words: folders the player can make, rename and delete (like Oxford's Favourites). A split Save button: the main part saves to the default folder, the arrow opens "Save to" (tick folders, make a new one). The folder picked last becomes the default, and the menu says so at the bottom | Decided |
| 3.10c | Quiz time: how fast you answer doesn't matter, but answering within 12 s gives a bonus | Decided (confirming: no hard cut-off at 12 s?) |
| 3.11 | Matching single player: time limit and scoring → see 3.5b and 3.5c | Decided |
| 3.12 | Mnemonics test: pick the word (shown the meaning, choose the right word) | Decided |
| 3.13 | Onboarding: new users pick their major right after their name (Computer Science, Biomedical or Industrial Engineering), then 2 free libraries from that major's first-year courses. Students who have no major yet are asked once on Learn (2026-12-09; year is not asked) | Decided |
| 3.14 | Coins buy libraries, and are mainly for showing off and customization (badges, profile items, effects) | Decided |
| 3.14a | Which cosmetics exist and their prices | Decided (2026-12-18), see 3.16b–f |
| 3.15 | Ranks page: Total XP, Weekly XP, Daily XP, and highest streaks | Decided |
| 3.16 | Profile page: username, email, password reset, profile picture, badges, effects, XP, level, and an estimated vocabulary size / band (e.g. "knows ~5,000 words", beginner / intermediate / advanced) based on past performance | Decided |
| 3.16b | Levels (2026-12-18): from total XP, growing steps (level 2 at 100 XP, level 10 at about 5,000, level 30 at about 45,000). On Profile with a bar to the next level, and as a small number next to names in Ranks, the sidebar and game rooms. A short toast on level up | Done |
| 3.16c | Profile picture: the letter avatar or an icon (about 30), on a chosen color. Free: 6 colors and 10 icons; the rest bought. No photo uploads | Done |
| 3.16d | Badges: earned automatically for milestones (streaks, games, lessons and courses finished, words mastered, first win against people, levels) plus a few bought in the Store. Shown on Profile; pick up to 3 to show next to your name | Done |
| 3.16e | Coins also buy: name color (Ranks and game rooms), avatar frames, and win effects (visual only: confetti free, fireworks, coin rain, trophy glow; on 2026-12-18 trophy glow became the "Hehehe raccoon" meme and a "Smug cat" meme was added, 2,000 each, with images the owner supplied). Prices (medium): colors 150, icons 200, name colors 300, frames 400–800, win effects 500, Store badges 1,000. Guests can use free items only; buying needs an account. Added 2026-12-18: name effects Fire, Gamer tag and Glitch (1,000 each), shown with the name color. Badges have tiers: easy ones plain, harder ones bronze, the hardest and Store badges gold (BadgeIcon) | Done |
| 3.16f | Layout: Profile is "you" (avatar, level, badges, streak, libraries, vocabulary size) with Store and Settings buttons. One Settings page: Account (display name, username, password, recovery code, stay signed in, devices, sign out), Learning (major; game options stay in each game's gear on Play), App (appearance), Other (Feedback, Contact developers, about), Your data. Store is its own page, opened from the coin pill on every page, Profile and Settings. Tab bar stays Home / Play / Learn / Ranks / Profile | Done |
| 3.16a | No email server: password reset uses a recovery code shown once at sign-up (the user saves it) | Done (2026-12-17). Decided with the user: accounts made before codes existed get **Settings → Make a new recovery code** (asks the password; a new code cancels the old one) and a one-time note on Home; using a code ("Forgot password?" on sign-in: username + code + new password) **uses it up**: a new code is shown once and every other device is signed out. Codes are 12 letters and digits (XXXX-XXXX-XXXX, no 0/O or 1/I/L), typed in any case with or without dashes; only a hash is stored. Tries are limited like sign-in |
| 3.18 | New mode for learning, not testing: study up to 10 words (strict maximum), then test yourself, with no time pressure | Decided |
| 3.18a | Where it lives (Learn or Play), whether the player picks the count (up to 10), test format, rewards | Skipped (2026-12-17): the user decided not to build study mode |
| 3.17 | All game scores use bigger numbers: steps of 10 (10, 20, 30), with 5s and similar for powers, bonuses and penalties. Card challenge and Blitz become 30 / 20 / 10 | Decided |

### 3P. Play area redesign (agreed 2026-12-10; all steps done 2026-12-17)

**Why.** The setup pages ask every question before every game: Card challenge alone shows 2 game types × 3 kinds
of opponents, then words. A new player meets six unfamiliar options before playing once, and few read the rules.
Room codes also only work inside the game they were made in, so joining a friend means finding the right game
first. The fix follows the pattern of fast online games (like PUBG: pick a map, press Play, change preferences only
when you want to): **one Play button per game, saved preferences, and friends rooms one step away.**

**Layout** (drafts approved 2026-12-10):

```
Play
  Join friends   [ code ]                     <- any game's code
  Card challenge   Classic · General words   [gear] [Play]
  Matching         General words              [gear] [Play]
  Mnemonics        Standard · Calculus        [gear] [Play]
  Quiz             Solo · 10 words            [gear] [Play]
  + Create a room
```

| # | Requirement | Status |
|---|---|---|
| 3P.1 | The Play page lists the games, each with one **Play** button and a one-line summary of its saved preferences ("Classic · General words"). Play starts at once with those preferences: matchmaking for Card challenge, Matching and Mnemonics, the Quiz for the Quiz. A new player plays without choosing anything | Done (2026-12-10): the summary shows the game type ("Blitz", "Standard"), or the Quiz's words and difficulty |
| 3P.2 | **Preferences** (a gear next to Play, opens a sheet): the choices a player changes rarely — game type (Classic / Blitz, Standard / Advanced), where words come from (general topics or their courses, nothing ticked = all), and **Bots fill empty seats** (on/off). Saved per game on the device and shown in the summary. These sheets replace today's step-by-step setup pages | Changed again (2026-12-17, decided with the user): **the words are in Preferences and apply to random players too**; matchmaking only puts players with the same pick together (a narrow pick can mean more bots). No difficulty filter: general words already follow each player's level. (2026-12-10: words were first left to rooms and practice.) Sheets built with the game type (step 2); **Bots fill empty seats** added in step 3 (2026-12-17); the summary on Play adds "No bots" when it's off. The Quiz's gear opens a sheet too (3P.12). **Play with** (random players / bots / alone) joined Preferences in step 5 (3P.5), and the setup pages are gone |
| 3P.3 | **Join friends** at the top of Play: one box that takes a code from any game and opens that game's room. Room codes become unique across all games (one list of codes on the server) | Done (2026-12-10) |
| 3P.4 | **Create a room** is a small entry low on the Play page (used less often). In the room, the host picks the game, game type, words and **Bots fill empty seats**, and can change them while friends join. The room shows the code with a copy button, the seats (empty seats say whether a bot will take them) and "Start · N players" Added 2026-12-18: only the host sees the code; the host can lock the room and remove a player (who can't rejoin); a waiting room stays open while someone in it is online, and screens leave a room that closed. | Done (2026-12-17). Decided with the user: **Create a room asks for the game first**; **bots are off** in a new room (the host turns them on); the setup pages lost their Friends option. A room needs two players to start (a friend, or bots). Switching the game keeps the code, people, host, words and bots, and everyone's screen follows |
| 3P.5 | ~~**Practice with bots** is its own quiet entry for playing alone or against bots~~ Playing with bots or alone is a choice in the game's Preferences: **Play with** = Random players / Bots / Alone (Alone for Matching and Mnemonics only; Card challenge needs opponents). Bots never join a random-players game unless the player allowed them | Done (2026-12-17). Changed with the user: a separate Practice entry duplicated the Create a room sheet, so **Play with** went into the gear instead; **Bots fill empty seats** shows only under Random players; the summary on Play names Bots or Alone. The three setup pages are deleted, and their old addresses open Play |
| 3P.6 | **Finding players** (after Play): the countdown starts only once a second real player is found (not after 10 s alone), and then any player can **Start now**; more can still join until it runs out. The screen shows the seats, how many players are searching, and Cancel. Bots take empty seats only if the player allowed them in Preferences. Replaces 3.4l and 3.4m (bots after 10 s, Skip) | Done (2026-12-17). Decided with the user: the countdown is **10 s**; bots take the empty seats only if **every** player in the game allows them (otherwise the game is just the 2 or 3 people) |
| 3P.7 | Results: **Play again** uses the same settings (friends go back to their room, where the host can change them), and **Back to Play** | Done (2026-12-17): "Change game" became Back to Play and the Home button went (decided with the user); friends rooms keep "Play again together" |
| 3P.8 | No list of open public rooms for now: with few players online it would usually be empty. Matchmaking does the same job; a lobby list can come later if the app grows | Decided |
| 3P.9 | Unchanged: game rules and scoring, skill-based matchmaking (3.4k), rating only with random players, fairer games between levels, replay rule (3.4p), 4 seats at most | Decided |
| 3P.10 | Default preferences for a new player: Classic / Standard, general words, bots fill empty seats **on** (so a first game never waits for long) | Done (2026-12-17). Decided with the user: with bots on and nobody else searching, the game starts against bots after **10 s alone** ("Play with bots now" right away) |
| 3P.11 | Bots off and nobody else searching: after 30 s the screen offers "Play with bots instead" as a button; the search keeps going | Done (2026-12-17) |
| 3P.12 | Quiz is on the same list with the same Play + gear pattern; its gear holds topics, difficulty and parts of speech | Done (2026-12-17): a sheet like the other games' (it was a separate page); the Quiz setup page is gone, a course's Quiz button starts the Quiz on that course at once |
| 3P.13 | ~~Practice with bots is one screen where the player picks the game~~ | Replaced by Play with in Preferences (3P.5) |

**Build order** (each step usable on its own): (1) unique room codes across games and the Join friends box;
(2) Preferences sheets and the new Play page with Play buttons; (3) matchmaking that waits for a second real player,
with the bots preference; (4) the friends room where the host picks game, words and bots; (5) Play with (bots, alone) in Preferences and
the new results buttons. Earlier rows this replaces: 3.1 (step-by-step setup), 3.4l, 3.4m, and the "bots fill empty
seats" part of 3.4n and 3.5d.

## 4. Game table (Card challenge)

| # | Requirement | Status |
|---|---|---|
| 4.1 | Feels like a real card game: opponents' face-down cards visible | Decided |
| 4.2 | When someone challenges you, your own hand slides slightly down so the answer options are fully visible | Decided |
| 4.3 | Table and cards look better than the first preview | Built in build 2 from preview v3 (review in the app) |
| 4.3a | Small screens: opponents' cards squeezed to the top (left, middle, right), the player's own cards at the bottom, so the main board stays clean and the player sees their cards clearly | Decided |
| 4.3b | Touch screens (no hover): throwing takes two taps, the first lifts the card and the second throws the lifted card | Decided |
| 4.3c | Scores: on small screens, each player's score sits below their cards. On bigger screens, a compact scoreboard table on the right | Decided |
| 4.3d | When scores change, rows in the scoreboard reorder by score with a smooth animation | Decided |
| 4.3e | Preview v2 feedback: opponents' card backs must look better; left and right players' cards are vertical; on phones no gray boxes around opponents, and name/score placed cleanly | Decided |
| 4.4 | Works smoothly on phones | Decided |

## 5. Learn

| # | Requirement | Status |
|---|---|---|
| 5.1 | Concept lessons that actually teach: core idea, only the key terms needed, notation (e.g. →), quick recap, important concepts if any, examples, then 1–3 multiple-choice questions (theory and problems) | Decided |
| 5.1a | Flexible template: for every lesson, decide which sections to keep, drop or add (real code for programming, worked problem for math, no empty notation section, etc.). Always: core idea, example, recap, 1–3 questions | Decided |
| 5.1b | One word ≈ one lesson | Decided |
| 5.1c | Majors: Computer Science, Industrial Engineering, Biomedical Engineering — years 1–2 only | Decided |
| 5.1d | Words are picked from the real curricula (section 9), not from the old database | Decided |
| 5.1e | Two tiers: full lessons for core concepts; short glossary cards (definition + example) for the other words, linked from lessons | Decided |
| 5.1f | One lesson per weekly lecture topic, from the syllabi (5.8): about 14 per course. Labs are practice, covered by each lesson's final test and the course Quiz. Review weeks get no lesson. Dense weeks use the hard tier. First full course: Calculus for Engineers | Decided |
| 5.1g | Lesson length tiers: short (regular), full ≈ 2× short, hard ≈ 3× short, only for really hard topics (e.g. Maxwell's equations). Even a full lesson stays short. The check script caps prose at 200 / 420 / 620 words (code and math not counted). Students see only two kinds: "Quick lesson" (short and full tiers) and "Full lesson" (hard tier) | Decided |
| 5.1h | Lesson files: `content/lessons/<course>/<name>.md`, a small header (title, word, week, topic, tier, minutes) and Markdown sections. Required: "Core idea", an example section, "Recap", "Check yourself" with 1–3 questions of 3–4 options, exactly one right, each with a "Why:" line, and "Final test" with exactly 10 such questions that don't repeat "Check yourself". `pnpm check:lessons` checks all of this and that every formula renders | Decided |
| 5.2 | Lesson length: concise-to-balanced, about 1–5 minutes | Decided |
| 5.3 | Correct lesson questions give coins and XP | Decided |
| 5.3a | Each lesson ends with a final test: 10 theory and problem questions, a fixed pass mark (default 8/10). Passing finishes the lesson; course progress counts finished lessons only. Take it after the lesson or from the course page (check mark when passed, "Take test" button otherwise) | Decided |
| 5.3b | Final tests can't be passed by memorizing: problems get new numbers on every attempt (templates with a "Given:" line, 4–8 per lesson, all used every time); theory questions come from a pool at least twice the number drawn. Answers and explanations stay visible after each attempt | Decided |
| 5.3c | Problem template format (server/template.js): `Given: a = 2..6; b = -5..5 not 0; c = one of 1, 2, 5; d = a*b`, optional `Require:` lines, `[[formula]]` fill-ins in the question, options and Why (`[[+x]]` writes the sign). Formulas use a small safe parser (no code runs from lesson files). `pnpm check:lessons` draws every problem 400 times and fails on equal options, NaN, or math that doesn't render; `--show` prints sample draws | Decided |
| 5.3d | Fairness: every final-test question (problems and theory) must be answerable from that lesson alone, plus earlier lessons of the same course. Nothing from later topics or other lessons. If a test needs a fact, the lesson must teach it, and only if that fact belongs to the lesson's own syllabus topic; otherwise the question goes | Decided |
| 5.4 | Also: Quiz (problems) and Flashcards (theory), each with a short description so users know which to pick | Done |
| 5.4a | Flashcards (agreed 2026-12-17): on each course page (next to Quiz this course, with one line telling them apart) and each Saved folder. Rounds of 10 cards (fewer if smaller), words not mastered first, Next 10 brings words not shown yet, then starts over. Front: the word. Back: part of speech, level, meaning, an example, and "Read the lesson" when the course has a lesson for the word. Just flip and browse (tap / Space flips, arrows or a swipe move), no sorting. Small XP: 5 XP the first time a dealt card is flipped, once per word a day, at most 50 XP a day (defaults, easy to change) | Done |
| 5.5 | Lesson content is written ahead of time by Claude into project files, then reviewed by the team. One course at a time, flexible template, automatic checks. A pilot batch is reviewed before the rest | Decided |
| 5.5a | Users plugging in their own Google AI Studio key: not now, possible later | Decided (later) |
| 5.7 | Math notation is written in LaTeX in the lesson files and rendered in the app (KaTeX) | Decided |
| 5.8 | Syllabus source: "CAU Engineering School — Predicted Syllabi (CS, BE, IE · Years 1–2).pdf" (31 courses, 15-week topic tables; CS Computer Programming and CS Engineering Physics are real, the rest predicted). Physics differs per major, so it is not fully shared | Decided |
| 5.8b | Each account stores a major (cs / be / ie). It is asked once on a course page that differs by major (now Physics) and can be changed in Settings; onboarding (3.13) will reuse it. A course shows only the lessons of that major, numbered by its own weeks; before a major is chosen, only the shared lessons count | Decided |
| 5.8a | Physics is split per major (CS Engineering Physics vs the BE/IE plans). First the common core all three share, numbered by the BE/IE weeks: 1 foundations, 2 Newton's laws, 3 energy and momentum, 6 oscillations, 7 waves and sound, 10 thermodynamics, 11 heat transfer, 12 electrostatics, 13 circuits, 14 magnetism and induction. Then CS-only weeks (Maxwell, semiconductors, MOSFETs, CMOS, timing, statistical mechanics) and BE/IE-only weeks (rotation and statics, elasticity, fluids, optics), each major with its own week numbers (5.8b, built in 1.8) | Decided |
| 5.9 | Biomedical and Industrial Engineering courses (the 20 not shared with Computer Science): word libraries first, for all 20, so the games and Quiz work for every major; lessons follow course by course afterwards. Same size as the Computer Science libraries (about 55 words with a definition and an example each), words taken from each course's syllabus topics (5.8). Written by year: year 1 courses of both majors first, then year 2 (2026-12-09) | Decided |
| 5.9a | Learn by major: "Your courses" (unlocked), then "Unlock more" with your major's courses by year and semester, then the other majors' courses in a collapsed "Other courses" section that can still be unlocked. Which major takes which course, and in which year and semester, is in data/curricula.txt (2026-12-09) | Decided |

## 6. Settings

| # | Requirement | Status |
|---|---|---|
| 6.1 | A settings page | Decided |
| 6.2 | For now: light / dark / system theme. More can be added later | Decided |

## 7. Server and speed

| # | Requirement | Status |
|---|---|---|
| 7.1 | Fix the slow pages (dashboard/leaderboard queries, requests in sequence) | Decided |
| 7.2 | Fix the problems found in the code review (tabs disconnecting each other, XP farming, hanging requests, blocking search, no rate limits / session expiry) | Decided |

## 8. Project-level

| # | Question | Status |
|---|---|---|
| 8.1 | Svelte 5 + Vite for the browser side; the Node server stays | Decided |
| 8.2 | Not live yet: start fresh, the database can be redesigned freely (no migrations) | Decided |
| 8.3 | No course rules or deadline. Keep the "drafted with help from Claude" notice in code file headers, not on the website | Decided |
| 8.4 | Local git set up; the pre-redesign code is the first commit. GitHub later | Done |
| 8.5 | Bug reports and suggestions (agreed 2026-12-17). A Feedback button in the top-right corner of every page (next to Search and coins) and in every game and final test's top bar (the corner on game screens without one). The sheet: Bug / Suggestion and a message up to 1000 characters; the page or game and question, device and screen size are attached. Under it, Contact developers: [@nurislom255](https://t.me/nurislom255) on Telegram. 10 reports an hour per player. Reports go to the admin page's Feedback tab (open first, count badge): Done, Reopen, or Reply, which marks it done and shows the player the reply once, like a notice | Done |
| 8.6 | Account nudge for guests (agreed 2026-12-17). Optional pop-up "Create an account to use more features": shown on a menu page once the guest has finished a game, then at most every 3 days (never during a game or over another sheet). Lists keeping progress (guests are removed after 30 days unused), Ranks, any device, and a recovery code, with the guest's XP and coins. Buttons: Create account, I have an account (opens Sign in), Not now, Don't show again (this device) | Done |

## 9. Curricula (years 1–2 only)

Courses shared by several majors are written once and shown in each.

**Computer Science (60610100)**
- Y1 S1: Calculus for Engineers · Computer Programming · Physics
- Y1 S2: Introduction to Computing, AI and Professional Ethics · Object-Oriented Programming · Linear Algebra
- Y2 S1: Discrete Mathematics · Data Structures and Algorithm Analysis · Database Systems
- Y2 S2: Probability and Statistics · Software Engineering
- Y2 S2 elective 1: Machine Learning and NLP · Computer Organization and Architecture · SQL and Data Modelling · Theory of Automata

**Biomedical Engineering (60711800)**
- Y1 S1: Introduction to Biomedical Engineering and Programming · Calculus for Engineers · Engineering Drawings
- Y1 S2: Physics · Chemistry for Engineers · Computer Aided Engineering Graphics
- Y2 S1: Medical Biology and Lab · Biosensors and Signals · Dynamics and Mechanical Response of Materials
- Y2 S2: Molecular and Cell Biology · Biomedical Probability, Statistics and Linear Algebra
- Y2 S2 elective 1: Human Anatomy and Physiology · Neural Engineering

**Industrial Engineering (60712200)**
- Y1 S1: Introduction to Industrial Engineering and Programming · Calculus for Engineers · Engineering Drawings
- Y1 S2: Physics · Linear Algebra · Computer Aided Engineering Graphics
- Y2 S1: Basic Electrical and Electronics Engineering · Advanced 3D Modeling · Dynamics and Mechanical Response of Materials · Engineering Materials
- Y2 S2: Fundamentals of Machine Elements · Measurement and Metrology · Metal Processing and Internship
- Y2 S2 elective 1: Informatics and Basics of Programming · 3D Scanning and Reverse Engineering

**Shared:** Calculus for Engineers (all 3) · Physics (all 3) · Linear Algebra (CS, IE) · Engineering Drawings (BME, IE) · Computer Aided Engineering Graphics (BME, IE) · Dynamics and Mechanical Response of Materials (BME, IE)

**Total:** 35 different courses.
