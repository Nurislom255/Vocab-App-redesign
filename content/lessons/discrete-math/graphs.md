---
title: Graphs
word: graph
week: 12
topic: Graphs
tier: full
minutes: 5
---
## Core idea

A **graph** $G = (V, E)$ is a set of **vertices** joined by **edges**. Graphs model road maps, computer networks, social networks, web links and task dependencies, so a single set of ideas solves problems in all of them.

## Terminology

- An edge joins two vertices; they are **adjacent**. In a **directed** graph edges have a direction.
- The **degree** of a vertex is the number of edges touching it.
- **Handshake lemma**: the degrees add up to $2|E|$, because each edge has two ends. So the number of odd-degree vertices is always even.
- **Complete graph** $K_n$: every pair joined, $\binom{n}{2} = \dfrac{n(n-1)}{2}$ edges. **Bipartite** graph: vertices split into two groups with edges only between them; $K_{m,n}$ has $mn$ edges.
- A **path** follows edges from vertex to vertex; a **cycle** returns to its start. A graph is **connected** if there is a path between every pair.

## Representations

| | Adjacency matrix | Adjacency list |
|---|---|---|
| Storage | $n \times n$ entries | $n$ lists with $2|E|$ entries (undirected) |
| Is $u$–$v$ an edge? | $O(1)$ | scan $u$'s list |
| Good for | dense graphs | sparse graphs, like most real networks |

## Euler and Hamilton

- An **Euler circuit** uses every **edge** exactly once and returns to the start. A connected graph has one exactly when **every vertex has even degree**. With exactly **two** odd vertices there is an **Euler path** (starting at one odd vertex and ending at the other). This settled Euler's Königsberg bridges problem in 1736: four odd vertices, so no walk.
- A **Hamilton circuit** visits every **vertex** exactly once. No simple test is known; finding one is a famously hard problem. $K_n$ has $(n-1)!/2$ different Hamilton circuits.

## Worked example

A graph has degrees 3, 3, 2, 2, 2. The sum is 12, so it has 6 edges. Two vertices are odd, so if it's connected it has an Euler path from one degree-3 vertex to the other, but no Euler circuit.

## Recap

- Degree sum $= 2|E|$; odd vertices come in pairs.
- $K_n$: $n(n-1)/2$ edges; $K_{m,n}$: $mn$.
- Matrix $n^2$ vs list $n + 2|E|$.
- Euler circuit: all degrees even; Euler path: exactly two odd.

## Check yourself

### Can a graph have exactly one vertex of odd degree?
- [ ] Yes
- [x] No
- [ ] Only if it is directed
Why: The degree sum is even.

### What does an Euler circuit visit exactly once?
- [x] Every edge
- [ ] Every vertex
- [ ] Every cycle
Why: Hamilton circuits visit every vertex once.

### Which representation suits a sparse graph?
- [ ] Adjacency matrix
- [x] Adjacency list
- [ ] Either uses the same memory
Why: It stores only the edges that exist.

## Final test

### A graph's vertices have degrees [[d1]], [[d2]], [[d3]], [[d4]] and [[d5]]. How many edges does it have?
Given: d1 = 1..6; d2 = 1..6; d3 = 1..6; d4 = 1..6; d5 = 1..6
Require: (d1 + d2 + d3 + d4 + d5) % 2 == 0
- [x] $[[(d1 + d2 + d3 + d4 + d5)/2]]$
- [ ] $[[d1 + d2 + d3 + d4 + d5]]$
- [ ] $5$
- [ ] $[[(d1 + d2 + d3 + d4 + d5)/2 + 1]]$
Why: Degree sum $[[d1 + d2 + d3 + d4 + d5]] = 2|E|$.

### How many edges does $[[pick(t, "K_{" + n + "}", "K_{" + m + "," + n + "}")]]$ have?
Given: t = 0..1; m = 2..6; n = 3..12
- [x] $[[pick(t, n*(n - 1)/2, m*n)]]$
- [ ] $[[pick(t, n*(n - 1), m + n)]]$
- [ ] $[[pick(t, n^2, (m + n)*(m + n - 1)/2)]]$
- [ ] $[[pick(t, n, m*n - 1)]]$
Why: [[pick(t, "Every pair of the " + n + " vertices is joined: C(" + n + ", 2)", "Each of the " + m + " vertices on one side meets each of the " + n + " on the other")]].

### A connected graph has [[k]] vertices of odd degree. What can you say?
Given: k = one of 0, 2, 4, 6
- [x] [[pick(k/2, "It has an Euler circuit", "It has an Euler path, but no Euler circuit", "It has neither an Euler path nor an Euler circuit", "It has neither an Euler path nor an Euler circuit")]]
- [ ] [[pick(k/2, "It has an Euler path, but no Euler circuit", "It has an Euler circuit", "It has an Euler circuit", "It has an Euler path, but no Euler circuit")]]
- [ ] It has a Hamilton circuit
- [ ] [[pick(k/2, "It has no Euler circuit", "It has neither an Euler path nor an Euler circuit", "It has an Euler path, but no Euler circuit", "It has an Euler circuit")]]
Why: Euler circuit: no odd vertices. Euler path: exactly two.

### A graph has [[n]] vertices and [[m]] edges (undirected). How many entries does [[pick(t, "its adjacency matrix", "its adjacency list (all lists together)")]] hold?
Given: n = 10..100 step 10; m = 10..200 step 10; t = 0..1
Require: m <= n*(n - 1)/2
- [x] $[[pick(t, n*n, 2*m)]]$
- [ ] $[[pick(t, 2*m, n*n)]]$
- [ ] $[[m]]$
- [ ] $[[n + m + 1]]$
Why: [[pick(t, "One entry for every ordered pair of vertices", "Each edge appears in both endpoints' lists")]].

### How many different Hamilton circuits does $K_{[[n]]}$ have?
Given: n = 4..9
- [x] $[[pick(n - 4, 3, 12, 60, 360, 2520, 20160)]]$
- [ ] $[[pick(n - 4, 6, 24, 120, 720, 5040, 40320)]]$
- [ ] $[[n*(n - 1)/2]]$
- [ ] $[[pick(n - 4, 24, 120, 720, 5040, 40320, 362880)]]$
Why: $([[n]] - 1)!/2$: fix the start, and each circuit can be travelled in 2 directions.

### A simple graph on [[n]] vertices has [[m]] edges. How many edges does its complement (the pairs that are not edges) have?
Given: n = 5..15; m = 3..30
Require: m <= n*(n - 1)/2
- [x] $[[n*(n - 1)/2 - m]]$
- [ ] $[[n*n - m]]$
- [ ] $[[n - m + 10]]$
- [ ] $[[n*(n - 1) - m]]$
Why: $K_{[[n]]}$ has $[[n*(n - 1)/2]]$ possible edges; [[m]] are used.

### What is a connected graph?
- [x] One where every pair of vertices has a path between them
- [ ] One where every pair is adjacent
- [ ] One with no cycles
- [ ] One with all degrees equal
Why: "Every pair adjacent" is a complete graph.

### What is a bipartite graph?
- [ ] A graph with two edges
- [x] A graph whose vertices split into two groups with edges only between the groups
- [ ] Two separate graphs
- [ ] A directed graph
Why: Like students and the courses they take.

### What did Euler show about the bridges of Königsberg?
- [x] No walk crosses every bridge exactly once, since four land areas had odd degree
- [ ] Such a walk exists
- [ ] The city needed a new bridge to be connected
- [ ] Graphs can't model bridges
Why: An Euler path needs 0 or 2 odd vertices.

### Why is the Hamilton circuit problem considered hard?
- [ ] It has no applications
- [x] No efficient general algorithm is known to decide if one exists
- [ ] It is the same as the Euler problem
- [ ] It is impossible for every graph
Why: Unlike Euler circuits, there is no simple degree test.

### What is the degree of a vertex?
- [ ] Its label
- [x] The number of edges touching it
- [ ] Its distance from the start
- [ ] The number of vertices
Why: Loops count twice.

### What does a directed graph model better than an undirected one?
- [x] One-way relationships, like web links or one-way streets
- [ ] Friendships
- [ ] Undirected roads
- [ ] Nothing
Why: An edge from $u$ to $v$ need not go back.

### How fast can an adjacency matrix answer "is $u$ joined to $v$"?
- [x] $O(1)$
- [ ] $O(n)$
- [ ] $O(n^2)$
- [ ] $O(\log n)$
Why: Look up one entry.

### What is a cycle in a graph?
- [ ] Any edge
- [x] A path that returns to its starting vertex without repeating edges
- [ ] A vertex with degree 2
- [ ] A complete graph
Why: Trees (next week) have none.
