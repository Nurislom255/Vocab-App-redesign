---
title: What is AI?
word: artificial intelligence
week: 7
topic: What is AI?
tier: full
minutes: 5
---
## Core idea

**Artificial intelligence** is the field of building systems that do tasks we'd call intelligent: recognising speech, planning a route, playing chess, answering questions. There are two big approaches: write the knowledge as **rules** (symbolic AI) or let the system **learn** it from data (machine learning). Many problems are also solved by **search**.

## A short history

| Year | Milestone |
|---|---|
| 1950 | Turing proposes the "imitation game" (Turing test) |
| 1956 | The Dartmouth workshop names the field "artificial intelligence" |
| 1966 | ELIZA, an early chatbot, imitates a therapist with simple patterns |
| 1970s, late 1980s | "AI winters": funding collapses after promises fail |
| 1980s | Expert systems: thousands of hand-written rules |
| 1997 | IBM's Deep Blue beats chess champion Kasparov |
| 2012 | Deep learning wins the ImageNet image contest by a wide margin |
| 2016 | AlphaGo beats Go champion Lee Sedol |
| 2022 | ChatGPT brings large language models to the public |

## Symbolic AI vs machine learning

**Symbolic AI** stores knowledge as rules: `IF fever AND rash THEN suspect measles`. It is explainable, but writing every rule is slow and brittle. **Machine learning** finds patterns in examples, such as millions of labelled photos. It handles messy data well but needs lots of data and is harder to explain.

## Search and game playing

Many AI problems are **search** through a space of **states**: positions in a puzzle, cities on a route. **Breadth-first search** explores level by level; **depth-first search** follows one path deep first. With branching factor $b$ and depth $d$, a tree has about $b^d$ leaves: chess has $b \approx 35$, so looking 6 moves ahead means about $35^6 \approx 1.8$ billion positions.

In two-player games, **minimax** assumes both sides play their best: your move picks the **maximum** score, and the opponent's reply picks the **minimum**.

## Worked example

You have two moves. After move L the opponent can leave scores 3 or 8; after move R, 5 or 6. The opponent minimises: L gives 3, R gives 5. You maximise: choose R, value 5.

## Recap

- AI: tasks we'd call intelligent; named in 1956.
- Symbolic (rules, explainable) vs machine learning (data, flexible).
- Search trees grow like $b^d$; minimax alternates max and min.

## Check yourself

### In which year was the term "artificial intelligence" coined?
- [ ] 1936
- [x] 1956
- [ ] 1997
Why: At the Dartmouth workshop.

### What is an "AI winter"?
- [x] A period when AI funding and interest collapsed
- [ ] A cold data centre
- [ ] A chess opening
Why: It followed over-promising.

### What is a weakness of symbolic AI?
- [ ] It can't be explained
- [x] Writing and maintaining every rule by hand is slow and brittle
- [ ] It needs millions of examples
Why: The real world has endless exceptions.

## Final test

### A game has branching factor [[b]]. About how many positions are there [[d]] moves ahead?
Given: b = 2..10; d = 2..6
- [x] [[b^d]]
- [ ] [[b*d]]
- [ ] [[d^b]]
- [ ] [[b^(d - 1)]]
Why: Each level multiplies by [[b]]: $[[b]]^{[[d]]} = [[b^d]]$.

### You choose move L or R. After L the opponent can leave scores [[a]] or [[b]]; after R, [[c]] or [[d]]. With minimax, what is the value of the game?
Given: a = 1..9; b = 1..9; c = 1..9; d = 1..9
- [x] [[max(min(a, b), min(c, d))]]
- [ ] [[max(max(a, b), max(c, d))]]
- [ ] [[min(max(a, b), max(c, d))]]
- [ ] [[min(min(a, b), min(c, d))]]
Why: The opponent minimises: L → [[min(a, b)]], R → [[min(c, d)]]. You take the larger: [[max(min(a, b), min(c, d))]].

### In which decade did [[pick(t, "the Dartmouth workshop name the field", "ELIZA appear", "Deep Blue beat Kasparov", "AlphaGo beat Lee Sedol", "ChatGPT launch", "Turing propose his test")]]?
Given: t = 0..5; y = pick(t, 1956, 1966, 1997, 2016, 2022, 1950); s = 0..3
- [x] The [[floor(y/10)*10]]s
- [ ] The [[floor(y/10)*10 + pick(s, 10, -10, -20, -30)]]s
- [ ] The [[floor(y/10)*10 + pick(s, 20, 10, -10, -20)]]s
- [ ] The [[floor(y/10)*10 + pick(s, 30, 20, 10, -10)]]s
Why: It happened in [[y]].

### Which approach is this: [[pick(t, "a medical system built from 3,000 IF–THEN rules written by doctors", "a spam filter trained on a million labelled emails", "a route planner exploring roads from city to city", "a photo app that learned faces from millions of examples", "a tax program encoding the tax law as rules", "a puzzle solver trying moves until it reaches the goal")]]?
Given: t = 0..5
- [x] [[pick(t, "Symbolic AI (hand-written rules)", "Machine learning (learned from data)", "Search through a state space", "Machine learning (learned from data)", "Symbolic AI (hand-written rules)", "Search through a state space")]]
- [ ] [[pick(t, "Machine learning (learned from data)", "Search through a state space", "Symbolic AI (hand-written rules)", "Search through a state space", "Machine learning (learned from data)", "Symbolic AI (hand-written rules)")]]
- [ ] [[pick(t, "Search through a state space", "Symbolic AI (hand-written rules)", "Machine learning (learned from data)", "Symbolic AI (hand-written rules)", "Search through a state space", "Machine learning (learned from data)")]]
- [ ] Not AI at all: a random number generator
Why: Rules written by people → symbolic; patterns from examples → machine learning; exploring states → search.

### Breadth-first search with branching factor [[b]] explores every node down to depth [[d]] (the root is depth 0). How many nodes is that?
Given: b = 2..5; d = 2..5
- [x] [[(b^(d + 1) - 1)/(b - 1)]]
- [ ] [[b^d]]
- [ ] [[b*d]]
- [ ] [[b^(d + 1)]]
Why: $1 + [[b]] + \dots + [[b]]^{[[d]]} = [[(b^(d + 1) - 1)/(b - 1)]]$.

### A delivery robot must visit [[n]] places. If it tries every possible order, how many orders are there?
Given: n = 4..9
- [x] [[pick(n - 4, 24, 120, 720, 5040, 40320, 362880)]]
- [ ] [[n^2]]
- [ ] [[2^n]]
- [ ] [[n*(n - 1)]]
Why: $[[n]]! = [[pick(n - 4, 24, 120, 720, 5040, 40320, 362880)]]$: this explosion is why smarter search is needed.

### What does the Turing test check?
- [x] Whether a machine's conversation can't be told apart from a human's
- [ ] How fast a computer is
- [ ] Whether a program halts
- [ ] Whether a machine has feelings
Why: Turing's "imitation game".

### What is a strength of machine learning over symbolic AI?
- [ ] It is always explainable
- [x] It can learn patterns too complex to write as rules
- [ ] It needs no data
- [ ] It never makes mistakes
Why: Like recognising faces in photos.

### What does minimax assume about the opponent?
- [ ] They play randomly
- [x] They always choose the move that is worst for you
- [ ] They copy your moves
- [ ] They never move
Why: You plan for the best play on both sides.

### How does depth-first search differ from breadth-first search?
- [x] It follows one path as deep as possible before backing up
- [ ] It explores level by level
- [ ] It only works on games
- [ ] It always finds the shortest path
Why: BFS goes level by level.

### Which achievement in 2016 surprised experts, because the game was thought too hard for decades?
- [ ] Deep Blue at chess
- [x] AlphaGo at Go
- [ ] ELIZA at conversation
- [ ] ChatGPT at writing
Why: Go has far more positions than chess.

### What is a state space?
- [ ] Memory in a computer
- [x] All the situations a problem can be in, linked by actions
- [ ] A space station
- [ ] A database
Why: Search moves through it toward a goal.

### Why do chess programs not search all positions to the end of the game?
- [ ] They aren't allowed to
- [x] The tree grows exponentially, far beyond any computer
- [ ] Chess has few positions
- [ ] They don't know the rules
Why: They search a few moves ahead and estimate.

### What made ELIZA seem intelligent?
- [x] Simple pattern-matching rules that reflected the user's words back
- [ ] A neural network
- [ ] Huge amounts of training data
- [ ] Real understanding of language
Why: People read meaning into its replies: the "ELIZA effect".
