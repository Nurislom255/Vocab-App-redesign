# VocabApp redesign — requirements and decisions

The single list of everything we agreed on. Nothing gets built that isn't here, and nothing here is
decided until it's marked **Decided**. Open questions are answered by the team, not assumed.

Status: `Open` (needs a decision) · `Decided` (ready to build) · `In progress` · `Done`

---

## 1. Look and feel

| # | Requirement | Status |
|---|---|---|
| 1.1 | Clean, minimal, calm, flat, lots of white space, as beautiful as Apple's design | Decided |
| 1.2 | Liquid-glass style blur on bars, sheets and dialogs | Decided |
| 1.3 | Smooth, satisfying animations everywhere (page changes, cards, sheets, buttons) | Decided |
| 1.4 | Works smoothly on phones, not just "fits" | Decided |
| 1.5 | Tabs switch instantly; content shows placeholder shapes while loading, never a frozen screen | Decided |
| 1.6 | Intuitive navigation (sidebar on desktop, bottom tab bar on phones — proposed) | Open |

## 2. Home

| # | Requirement | Status |
|---|---|---|
| 2.1 | Play instantly with no setup: one big "Play now" button | Decided |
| 2.2 | "Play now" starts Quiz (single player: no waiting for others, no forced bots) | Decided |
| 2.3 | Not crammed: only what matters on one screen | Decided |

## 3. Games and play setup

| # | Requirement | Status |
|---|---|---|
| 3.1 | No single "Game → Opponents → Topics" screen for every game. Each game gets only the options that make sense for it, shown step by step | Decided |
| 3.2 | Not every game is multiplayer | Decided |
| 3.3 | Quiz (was "Quiz race"): single player only | Decided |
| 3.4 | Card challenge: the multiplayer game (friends, random, bots) | Decided |
| 3.4a | Card challenge improvements — which ones | Open (discussing) |
| 3.5 | Matching: single player and multiplayer (up to 4). Multiplayer is one shared board: a matched pair disappears/locks for everyone. A player who tries a wrong match is locked out of that word; the others can still match it | Decided |
| 3.5a | Matching always uses 13 pairs; not changeable | Decided |
| 3.6 | Mnemonics (memorize in time): choose 7, 12 or 17 words and 30, 45 or 60 s. Move freely between words to see definitions, and examples on request, until time is up | Decided |
| 3.6a | When time is up, each player takes their own quiz on those words (not shared, not in lockstep; anyone can finish early). 12 s per word. Most correct answers wins | Decided |
| 3.6b | Mnemonics: single player, multiplayer or both; tie-break rule | Open |
| 3.7 | Topic is optional: "General words" (the dictionary) must be playable, not only course words | Decided |
| 3.8 | Topics not hard-coded; player picks from all their courses | Decided |
| 3.9 | General words difficulty: Easy = A1–B1, Medium = B1–C1, Hard = B2–C2 | Decided |

## 4. Game table (Card challenge)

| # | Requirement | Status |
|---|---|---|
| 4.1 | Feels like a real card game: opponents' face-down cards visible | Decided |
| 4.2 | When someone challenges you, your own hand slides slightly down so the answer options are fully visible | Decided |
| 4.3 | Table and cards look better than the first preview | Open (needs a new preview) |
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
| 5.1f | Number of core lessons per course; where each course's topic list comes from | Open |
| 5.2 | Lesson length: concise-to-balanced, about 1–5 minutes | Decided |
| 5.3 | Correct lesson questions give coins and XP | Decided |
| 5.4 | Also: Quiz (problems) and Flashcards (theory), each with a short description so users know which to pick | Decided |
| 5.5 | Lesson content is written ahead of time by Claude into project files, then reviewed by the team. One course at a time, flexible template, automatic checks. A pilot batch is reviewed before the rest | Decided |
| 5.5a | Users plugging in their own Google AI Studio key: not now, possible later | Decided (later) |
| 5.7 | How math notation is shown (plain symbols vs a math renderer) | Open |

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
| 8.1 | Framework allowed if it suits the requirements. Proposed: Svelte 5 + Vite for the browser side, Node server stays | Proposed, waiting for OK |
| 8.2 | Users are students. Is the app live with accounts whose progress must be kept? | Open |
| 8.3 | Course rules or deadline; keep the "drafted with help from Claude" headers | Open |
| 8.4 | GitHub later (date unknown). Local git before changes? | Open |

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
