---
title: Stacks and queues
word: stack
week: 4
topic: Stacks and queues
tier: full
minutes: 5
---
## Core idea

**Stacks** and **queues** restrict where you can add and remove items, and that restriction makes them simple, fast and very useful. A stack is **LIFO** (last in, first out), like a pile of plates. A queue is **FIFO** (first in, first out), like a line at a ticket office.

## Stacks

Operations: `push(x)` onto the top, `pop()` the top, `top()` to look. All $O(1)$, with an array (push/pop at the end) or a linked list (at the head).

Uses: function calls (the **call stack**), undo, matching brackets, backtracking, and evaluating expressions.

**Postfix** (reverse Polish) notation writes operators after their operands: `3 4 + 5 *` means $(3 + 4) \times 5$. Evaluate it with a stack: push numbers; on an operator, pop two, apply, push the result.

| Infix | Postfix |
|---|---|
| `a + b * c` | `a b c * +` |
| `(a + b) * c` | `a b + c *` |
| `a * b + c` | `a b * c +` |

## Queues

Operations: `enqueue(x)` at the back, `dequeue()` from the front, `front()`. All $O(1)$ with a linked list (head and tail pointers) or a **circular buffer**: an array with `head` and `size`, where the next free slot is `(head + size) % capacity`, so the array is reused without shifting.

Uses: task scheduling, print queues, buffering network packets, and breadth-first search.

## Deques

A **deque** (double-ended queue) allows insertion and removal at both ends in $O(1)$. `std::deque` provides it; `std::stack` and `std::queue` are adapters built on top of one.

## Worked example

Evaluate `2 3 4 * + 5 -`: push 2, 3, 4; `*` pops 4 and 3 → 12; `+` pops 12 and 2 → 14; push 5; `-` pops 5 and 14 → 9.

## Recap

- Stack: LIFO, push/pop/top at one end.
- Queue: FIFO, enqueue at the back, dequeue at the front.
- Postfix evaluation with a stack; circular buffer index `(head + size) % capacity`.
- Deque: both ends.

## Check yourself

### Which structure is LIFO?
- [x] Stack
- [ ] Queue
- [ ] Circular buffer
Why: The last item pushed is popped first.

### Which structure does breadth-first search use?
- [ ] Stack
- [x] Queue
- [ ] Deque only
Why: Vertices are visited in the order they were found.

### What does postfix notation avoid?
- [x] The need for brackets and precedence rules
- [ ] Operators
- [ ] Numbers
Why: The order of operations is fixed by position.

## Final test

### A stack does: push [[a]], push [[b]], push [[c]], pop, push [[d]], [[pick(t, "pop", "push " + e)]]. What is on top, and how many items are there?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; e = 40..49; t = 0..1
- [x] Top [[pick(t, b, e)]], size [[pick(t, 2, 4)]]
- [ ] Top [[pick(t, d, d)]], size [[pick(t, 3, 4)]]
- [ ] Top [[a]], size [[pick(t, 2, 4)]]
- [ ] Top [[pick(t, c, a)]], size [[pick(t, 3, 5)]]
Why: After the first pop removes [[c]], the stack is [[a]], [[b]], [[d]]; then [[pick(t, d + " is popped", e + " is pushed")]].

### A queue does: enqueue [[a]], enqueue [[b]], enqueue [[c]], dequeue, enqueue [[d]], dequeue. What is at the front now?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39
- [x] [[c]]
- [ ] [[d]]
- [ ] [[b]]
- [ ] [[a]]
Why: FIFO: the two dequeues remove [[a]] then [[b]], leaving [[c]], [[d]].

### What is the value of the postfix expression `[[pick(t, a + " " + b + " + " + c + " *", a + " " + b + " " + c + " * +", a + " " + b + " * " + c + " -", a + " " + b + " " + c + " + -")]]`?
Given: a = 2..9; b = 2..9; c = 2..9; t = 0..3
- [x] [[pick(t, (a + b)*c, a + b*c, a*b - c, a - (b + c))]]
- [ ] [[pick(t, a + b*c, (a + b)*c, a*(b - c), a - b + c)]]
- [ ] [[pick(t, a*b + c, a*b + c, a*b + c, (a - b)*c)]]
- [ ] [[pick(t, (a + b)*c + 1, a + b*c + 1, a*b - c + 1, a - (b + c) + 1)]]
Why: Push numbers; each operator pops two and pushes the result.

### What is the postfix form of `[[pick(t, "a + b * c", "(a + b) * c", "a * b + c", "a - (b + c)", "(a + b) * (c - d)")]]`?
Given: t = 0..4
- [x] `[[pick(t, "a b c * +", "a b + c *", "a b * c +", "a b c + -", "a b + c d - *")]]`
- [ ] `[[pick(t, "a b + c *", "a b c * +", "a b c + *", "a b - c +", "a b c d + - *")]]`
- [ ] `[[pick(t, "a b * c +", "a b c + *", "a b c * +", "a b c - +", "a b + c * d -")]]`
- [ ] `[[pick(t, "+ a * b c", "* + a b c", "+ * a b c", "- a + b c", "* + a b - c d")]]`
Why: Operands keep their order; each operator comes right after its two operands, respecting precedence and brackets.

### A circular buffer has capacity [[C]], `head` = [[h]] and `size` = [[s]]. At which index does the next `enqueue` write?
Given: C = 6..12; h = 0..11; s = 1..5
Require: h < C
- [x] [[(h + s) % C]]
- [ ] [[h + s]]
- [ ] [[(h + s + 1) % C]]
- [ ] [[(h - s + C) % C]]
Why: The next free slot is $(\text{head} + \text{size}) \bmod \text{capacity} = ([[h]] + [[s]]) \bmod [[C]]$.

### What does a stack-based checker do with `[[pick(t, "( [ ] )", "( [ ) ]", "( ( ) ", "{ [ ( ) ] }")]]`?
Given: t = 0..3
- [x] [[pick(t, "Accepts it: every closer matches the top of the stack", "Rejects it: ) arrives while [ is on top", "Rejects it: ( is left on the stack at the end", "Accepts it: every closer matches the top of the stack")]]
- [ ] [[pick(t, "Rejects it: [ is inside (", "Accepts it: the counts match", "Accepts it: the first pair matched", "Rejects it: three bracket types are mixed")]]
- [ ] It crashes on the first closer
- [ ] It accepts any string with as many openers as closers
Why: Push each opener; each closer must match the opener on top; the stack must be empty at the end.

### Why is a stack used for function calls?
- [x] The most recently called function must return first
- [ ] Functions are called in alphabetical order
- [ ] Queues are too slow
- [ ] To sort local variables
Why: Each call's frame is pushed and popped.

### What happens if you pop an empty stack?
- [ ] It returns 0
- [x] Underflow: an error the code must check for
- [ ] It returns the bottom item
- [ ] Nothing
Why: There is no top element.

### Why use a circular buffer for a queue?
- [x] Dequeues don't shift elements, and the array space is reused
- [ ] It sorts the queue
- [ ] It makes the queue LIFO
- [ ] It allows indexing by priority
Why: Head and tail just move around the ring.

### What is a deque?
- [ ] A stack of queues
- [x] A sequence with O(1) insertion and removal at both ends
- [ ] A sorted queue
- [ ] A queue with priorities
Why: Double-ended queue.

### Which structure fits an undo feature?
- [x] Stack
- [ ] Queue
- [ ] Hash table
- [ ] Circular buffer
Why: Undo reverses the most recent action first.

### Which structure fits a printer handling jobs in arrival order?
- [ ] Stack
- [x] Queue
- [ ] Binary tree
- [ ] Deque used as a stack
Why: First come, first served.

### With a linked list, where should a queue enqueue and dequeue?
- [x] Enqueue at the tail, dequeue at the head
- [ ] Both at the head
- [ ] Both at the tail
- [ ] Enqueue at the head, dequeue at the tail of a singly list
Why: Removing the tail of a singly list is O(n).

### What is `std::stack` in C++?
- [ ] A new data structure
- [x] An adapter that restricts another container (deque by default) to stack operations
- [ ] A linked list
- [ ] An array of fixed size
Why: It exposes only push, pop and top.
