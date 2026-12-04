---
title: Heaps and priority queues
word: heap
week: 11
topic: Binary heaps, priority queues and heapsort
tier: full
minutes: 6
---
## Core idea

A **priority queue** always hands back the most important item first: the next event in a simulation, the closest unvisited city in a route planner, the most urgent job for a CPU. A **binary heap** does this cheaply: insert and remove-the-top both take $O(\log n)$, and looking at the top takes $O(1)$.

## The heap property

A **max-heap** is a complete binary tree (every level full except possibly the last, which fills from the left) in which every parent is at least as large as its children. So the maximum is always at the root. A **min-heap** is the same with "at most".

Because the tree is complete, it fits in an array with no pointers. For the node at index $i$ (starting from 0):

$$\text{children: } 2i + 1,\ 2i + 2 \qquad \text{parent: } \left\lfloor \tfrac{i - 1}{2} \right\rfloor$$

A heap with $n$ keys has height $\lfloor \log_2 n \rfloor$.

## Insert and extract

- **Insert**: put the key at the end of the array, then **sift up**: while it is larger than its parent, swap them.
- **Extract-max**: take the root, move the last key into the root, then **sift down**: swap it with its larger child until both children are smaller.

Each moves along one path, so both are $O(\log n)$.

```cpp
std::priority_queue<int> pq;   // a max-heap
pq.push(5); pq.push(9); pq.push(2);
pq.top();   // 9
pq.pop();   // removes 9
```

## Building a heap and heapsort

**Heapify** turns an array into a heap by sifting down every non-leaf, from the last one back to the root. Most nodes are near the bottom and move only a little, so this takes $O(n)$, not $O(n \log n)$.

**Heapsort** builds a max-heap, then repeatedly swaps the root with the last element and sifts down. It sorts in place in $O(n \log n)$ worst case, but it is not stable.

## Worked example

Max-heap $[90, 70, 80, 40, 50, 60, 30]$; extract-max. Remove 90 and move 30 to the root: $[30, 70, 80, 40, 50, 60]$. 30's larger child is 80 (index 2): swap. Now 30 is at index 2 with child 60 (index 5): swap. Result: $[80, 70, 60, 40, 50, 30]$.

## Recap

- Max-heap: complete tree, parent ≥ children; max at the root.
- Array layout: children $2i+1, 2i+2$; parent $\lfloor (i-1)/2 \rfloor$.
- Insert sifts up, extract sifts down: $O(\log n)$. Peek: $O(1)$.
- Heapify is $O(n)$; heapsort is $O(n\log n)$ in place.

## Check yourself

### Where is the largest key in a max-heap?
- [x] At the root
- [ ] In the last leaf
- [ ] Anywhere
Why: Every parent is at least as large as its children.

### Why can a heap be stored in an array without pointers?
- [ ] Because it is sorted
- [x] Because it is a complete tree, so index formulas find children and parents
- [ ] Because it has no duplicates
Why: Children of $i$ are at $2i + 1$ and $2i + 2$.

### How long does building a heap from $n$ keys with heapify take?
- [ ] $O(n^2)$
- [ ] $O(n \log n)$
- [x] $O(n)$
Why: Most nodes are near the bottom and sift down only a short way.

## Final test

### In an array-based binary heap (indices start at 0), where are the children and the parent of the node at index [[i]]?
Given: i = 2..20
- [x] Children [[2*i + 1]] and [[2*i + 2]]; parent [[floor((i - 1)/2)]]
- [ ] Children [[2*i]] and [[2*i + 1]]; parent [[floor(i/2)]]
- [ ] Children [[2*i + 1]] and [[2*i + 2]]; parent [[i - 1]]
- [ ] Children [[i + 1]] and [[i + 2]]; parent [[floor((i - 1)/2)]]
Why: With 0-based indices, children are $2i + 1$ and $2i + 2$, and the parent is $\lfloor ([[i]] - 1)/2 \rfloor = [[floor((i - 1)/2)]]$. $2i$, $2i + 1$ is the 1-based layout.

### The max-heap $[ [[90*s]], [[70*s]], [[80*s]], [[40*s]], [[50*s]], [[60*s]], [[30*s]] ]$ is stored as an array. [[x*s]] is inserted. How many swaps does sift-up make?
Given: x = one of 35, 45, 55, 65, 75, 85, 95; s = 1..3; c = (x > 40) + (x > 70) + (x > 90)
- [x] [[c]]
- [ ] [[(c + 1) % 4]]
- [ ] [[(c + 2) % 4]]
- [ ] [[(c + 3) % 4]]
Why: The new key starts at index 7. Its parent chain is [[40*s]] (index 3), [[70*s]] (index 1), [[90*s]] (index 0); it swaps past each one it is larger than: [[c]] swap(s).

### Extract-max is run on the max-heap $[ [[90*s]], [[70*s]], [[80*s]], [[40*s]], [[50*s]], [[60*s]], [[30*s]] ]$. What is the array afterwards?
Given: s = 1..5
- [x] $[ [[80*s]], [[70*s]], [[60*s]], [[40*s]], [[50*s]], [[30*s]] ]$
- [ ] $[ [[80*s]], [[70*s]], [[30*s]], [[40*s]], [[50*s]], [[60*s]] ]$
- [ ] $[ [[30*s]], [[70*s]], [[80*s]], [[40*s]], [[50*s]], [[60*s]] ]$
- [ ] $[ [[70*s]], [[80*s]], [[60*s]], [[40*s]], [[50*s]], [[30*s]] ]$
Why: [[30*s]] moves to the root and sifts down: swap with the larger child [[80*s]], then with [[60*s]].

### In a [[d]]-ary heap (each node has up to [[d]] children, indices from 0), which indices hold the children of node [[i]]?
Given: d = 3..5; i = 1..6
- [x] [[d*i + 1]] to [[d*i + d]]
- [ ] [[2*i + 1]] to [[2*i + 2]]
- [ ] [[d*i]] to [[d*i + d - 1]]
- [ ] [[d*i + d]] to [[d*i + 2*d - 1]]
Why: Generalising $2i + 1, 2i + 2$: children of $i$ are $di + 1, \dots, di + d$, here $[[d*i + 1]]$ to $[[d*i + d]]$.

### A binary heap holds [[n]] keys. What is its height (a single node has height 0)?
Given: k = 3..12; j = 0..9; n = 2^k + floor(j*2^k/10)
- [x] [[k]]
- [ ] [[k + 1]]
- [ ] [[2*k]]
- [ ] [[floor(n/2)]]
Why: A complete tree of $n$ keys has height $\lfloor \log_2 n \rfloor$, and $2^{[[k]]} \le [[n]] < 2^{[[k + 1]]}$.

### Which of these arrays is a valid max-heap?
Given: t = 0..3
- [x] [[pick(t, "50, 30, 40, 10, 20, 35", "60, 50, 30, 20, 40, 10", "90, 80, 70, 60, 50, 40", "45, 40, 30, 35, 10, 20")]]
- [ ] [[pick(t, "50, 40, 30, 45, 20, 10", "60, 30, 50, 20, 40, 55", "40, 50, 30, 20, 10, 5", "70, 60, 50, 65, 30, 20")]]
- [ ] [[pick((t + 1) % 4, "50, 40, 30, 45, 20, 10", "60, 30, 50, 20, 40, 55", "40, 50, 30, 20, 10, 5", "70, 60, 50, 65, 30, 20")]]
- [ ] [[pick((t + 2) % 4, "50, 40, 30, 45, 20, 10", "60, 30, 50, 20, 40, 55", "40, 50, 30, 20, 10, 5", "70, 60, 50, 65, 30, 20")]]
Why: Check every index $i$ against its parent $\lfloor (i-1)/2 \rfloor$. In each wrong array, some child is larger than its parent.

### How long does it take to look at the maximum of a max-heap?
- [x] $O(1)$
- [ ] $O(\log n)$
- [ ] $O(n)$
- [ ] $O(n \log n)$
Why: It is always at index 0.

### How long does it take to find an arbitrary key in a heap?
- [ ] $O(1)$
- [ ] $O(\log n)$
- [x] $O(n)$
- [ ] $O(\log \log n)$
Why: A heap is only partly ordered, so the search may have to look everywhere.

### What does `std::priority_queue<int>` give you by default?
- [x] A max-heap
- [ ] A min-heap
- [ ] A sorted list
- [ ] A hash table
Why: Pass `std::greater<int>` as the comparator to get a min-heap.

### Which statement about heapsort is true?
- [ ] It needs $O(n)$ extra memory
- [x] It runs in $O(n \log n)$ in the worst case and sorts in place
- [ ] It is stable
- [ ] It is $O(n^2)$ on sorted input
Why: Heapsort is in place but not stable.

### What is the heap shape requirement?
- [ ] Every level is completely full
- [x] A complete tree: all levels full except maybe the last, filled from the left
- [ ] Each node has exactly two children
- [ ] The tree is a BST
Why: This shape is what makes the array layout work.

### During extract-max, which child does the sifting key swap with?
- [ ] The left one, always
- [x] The larger one
- [ ] The smaller one
- [ ] A random one
Why: Swapping with the larger child keeps the heap property for both subtrees.

### Which algorithm commonly uses a min-heap priority queue?
- [ ] Binary search
- [x] Dijkstra's shortest-path algorithm
- [ ] Bubble sort
- [ ] Linear probing
Why: It repeatedly takes the closest unvisited vertex.

### What is the difference between a max-heap and a BST?
- [x] A heap only orders parents over children; a BST orders left < node < right
- [ ] There is no difference
- [ ] A BST is always complete
- [ ] A heap is always sorted
Why: That weaker order is why a heap can't search quickly but can find the max quickly.
