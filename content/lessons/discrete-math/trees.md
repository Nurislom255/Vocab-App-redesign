---
title: Trees
word: tree
week: 13
topic: Trees
tier: full
minutes: 5
---
## Core idea

A **tree** is a connected graph with **no cycles**. Trees are everywhere in computing: file systems, the DOM of a web page, family trees, decision trees, search trees and the parse trees compilers build.

## Properties

For a graph with $n$ vertices, these are equivalent:

- it is a tree (connected, no cycles);
- it is connected and has exactly $n - 1$ edges;
- there is exactly **one** path between every pair of vertices.

Adding any edge to a tree creates a cycle; removing any edge disconnects it. A **forest** is a graph whose pieces are trees: with $c$ trees it has $n - c$ edges. Every tree with at least 2 vertices has at least 2 **leaves** (degree 1).

## Spanning trees

A **spanning tree** of a connected graph keeps all vertices and just enough edges to stay connected. A network can use one to avoid loops. A cycle $C_n$ has $n$ spanning trees (drop any one edge), and Cayley's formula says $K_n$ has $n^{n-2}$.

## Rooted and binary trees

Choosing a **root** gives each vertex a **parent**, **children** and a **depth**; the **height** is the greatest depth. In a **binary tree** each vertex has at most 2 children.

- A binary tree of height $h$ has at most $2^{h+1} - 1$ vertices, so $n$ vertices need height at least $\lceil \log_2(n+1) \rceil - 1$.
- A **full** binary tree (every internal vertex has exactly 2 children) with $i$ internal vertices has $i + 1$ leaves. A full $m$-ary tree has $(m-1)i + 1$ leaves.

## Traversals

For a binary tree with root A, children B and C, B's children D and E, C's children F and G:

| Traversal | Rule | Order |
|---|---|---|
| Preorder | root, left, right | A B D E C F G |
| Inorder | left, root, right | D B E A F C G |
| Postorder | left, right, root | D E B F G C A |
| Level order | depth by depth | A B C D E F G |

Inorder visits a binary search tree in sorted order; postorder evaluates expression trees.

## Worked example

A knockout tournament with 32 players is a full binary tree with 32 leaves, so $i + 1 = 32$ gives 31 matches (internal vertices).

## Recap

- Tree: connected, no cycles, $n - 1$ edges, unique paths.
- Forest of $c$ trees: $n - c$ edges.
- Height $h$: at most $2^{h+1} - 1$ vertices; full binary: leaves $= i + 1$.
- Pre, in, post, level order.

## Check yourself

### How many edges does a tree with $n$ vertices have?
- [ ] $n$
- [x] $n - 1$
- [ ] $n + 1$
Why: Fewer would disconnect it; more would create a cycle.

### How many paths join two vertices of a tree?
- [x] Exactly one
- [ ] At least two
- [ ] It depends on the tree
Why: Two different paths would form a cycle.

### Which traversal of a binary search tree gives sorted order?
- [ ] Preorder
- [x] Inorder
- [ ] Postorder
Why: Left subtree, root, right subtree.

## Final test

### A forest has [[n]] vertices and [[c]] trees. How many edges does it have?
Given: n = 10..60; c = 1..8
- [x] $[[n - c]]$
- [ ] $[[n - 1]]$
- [ ] $[[n + c]]$
- [ ] $[[n - c - 1]]$
Why: Each tree has one fewer edge than vertices: $[[n]] - [[c]] = [[n - c]]$.

### A full [[pick(m - 2, "binary", "ternary (3-ary)", "4-ary")]] tree has [[i]] internal vertices. How many leaves does it have?
Given: m = 2..4; i = 3..30
- [x] $[[(m - 1)*i + 1]]$
- [ ] $[[m*i]]$
- [ ] $[[(m - 1)*i]]$
- [ ] $[[m*i + 1]]$
Why: Leaves $= (m - 1)i + 1 = [[m - 1]] \times [[i]] + 1 = [[(m - 1)*i + 1]]$.

### [[pick(t, "What is the largest number of vertices in a binary tree of height " + h + "?", "A binary tree has " + (2^h + 1) + " vertices. What is its smallest possible height?")]]
Given: t = 0..1; h = 2..8
- [x] $[[pick(t, 2^(h + 1) - 1, h)]]$
- [ ] $[[pick(t, 2^h, h - 1)]]$
- [ ] $[[pick(t, 2*h + 1, h + 1)]]$
- [ ] $[[pick(t, 2^(h + 1), 2^h)]]$
Why: Level $d$ holds at most $2^d$ vertices, so height $h$ holds at most $2^{h+1} - 1$. [[pick(t, "", "Height " + (h - 1) + " holds at most " + (2^h - 1) + ", too few, so height " + h + " is needed.")]]

### The tree has root [[pick(u, "A", "M")]] with children [[pick(u, "B", "N")]] and [[pick(u, "C", "O")]]; [[pick(u, "B", "N")]] has children [[pick(u, "D", "P")]] and [[pick(u, "E", "Q")]]; [[pick(u, "C", "O")]] has children [[pick(u, "F", "R")]] and [[pick(u, "G", "S")]]. What is the [[pick(t, "preorder", "inorder", "postorder")]] traversal?
Given: u = 0..1; t = 0..2
- [x] [[pick(3*u + t, "A B D E C F G", "D B E A F C G", "D E B F G C A", "M N P Q O R S", "P N Q M R O S", "P Q N R S O M")]]
- [ ] [[pick(3*u + t, "D B E A F C G", "D E B F G C A", "A B D E C F G", "P N Q M R O S", "P Q N R S O M", "M N P Q O R S")]]
- [ ] [[pick(3*u + t, "D E B F G C A", "A B D E C F G", "D B E A F C G", "P Q N R S O M", "M N P Q O R S", "P N Q M R O S")]]
- [ ] [[pick(u, "A B C D E F G", "M N O P Q R S")]]
Why: [[pick(t, "Preorder visits the root first, then the left and right subtrees", "Inorder visits the left subtree, the root, then the right subtree", "Postorder visits both subtrees before the root")]].

### How many spanning trees does [[pick(t, "the cycle $C_{" + n + "}$", "the complete graph $K_{" + n + "}$")]] have?
Given: t = 0..1; n = 3..7
- [x] $[[pick(t, n, n^(n - 2))]]$
- [ ] $[[pick(t, n - 1, n^(n - 1))]]$
- [ ] $[[pick(t, 2*n, n*(n - 1)/2)]]$
- [ ] $[[pick(t, n*(n - 1), 2^n)]]$
Why: [[pick(t, "Remove any one of the " + n + " edges", "Cayley's formula: n^(n−2)")]].

### A tree has [[k]] vertices of degree 3 and every other vertex is a leaf. How many leaves does it have?
Given: k = 1..15
- [x] $[[k + 2]]$
- [ ] $[[3*k]]$
- [ ] $[[2*k]]$
- [ ] $[[k + 1]]$
Why: With $L$ leaves, $n = [[k]] + L$ and degree sum $3 \cdot [[k]] + L = 2(n - 1)$, so $L = [[k]] + 2 = [[k + 2]]$.

### What happens if you add an edge to a tree?
- [x] It creates exactly one cycle
- [ ] It disconnects the tree
- [ ] Nothing changes
- [ ] It creates a forest
Why: The new edge plus the unique old path forms a cycle.

### What is a leaf?
- [ ] The root
- [x] A vertex of degree 1 (no children in a rooted tree)
- [ ] An edge
- [ ] Any vertex
Why: Every tree with 2 or more vertices has at least 2.

### What is a spanning tree?
- [ ] Any tree
- [x] A tree containing every vertex of a connected graph, using some of its edges
- [ ] A tree with the most edges
- [ ] A binary tree
Why: Networks use them to avoid loops.

### What is the height of a rooted tree?
- [ ] The number of vertices
- [x] The greatest depth of any vertex
- [ ] The number of leaves
- [ ] The degree of the root
Why: A single root has height 0.

### Which traversal is used to evaluate an expression tree?
- [ ] Preorder
- [ ] Inorder
- [x] Postorder
- [ ] None
Why: Both operands must be computed before the operator.

### In a full binary tree, every internal vertex has how many children?
- [ ] 1
- [x] 2
- [ ] 0 or 1
- [ ] Any number
Why: "Full" means none have just one.

### How many matches are played in a knockout tournament of $n$ players?
- [x] $n - 1$
- [ ] $n$
- [ ] $n/2$
- [ ] $\log_2 n$
Why: Each match eliminates one player; all but one are eliminated.

### Which is not a tree?
- [ ] A path of 5 vertices
- [ ] A star with 6 leaves
- [x] A triangle
- [ ] A single vertex
Why: A triangle contains a cycle.
