---
title: Balanced search trees
word: AVL tree
week: 10
topic: AVL trees, rotations, red-black trees and B-trees
tier: hard
minutes: 8
---
## Core idea

A binary search tree is only fast while it stays short. Insert 1, 2, 3, …, $n$ in order and every node hangs off the right of the last one: the "tree" is a linked list and search costs $O(n)$. A **balanced search tree** repairs its shape after every insert and delete so that its height stays $O(\log n)$. Then search, insert and delete are all $O(\log n)$ in the worst case, not just on average. `std::map`, Java's `TreeMap` and every database index are balanced trees.

## Height and balance factor

Let the **height** of a single node be 0 and the height of an empty tree be $-1$. The **balance factor** of a node is

$$\text{bf} = \text{height(left)} - \text{height(right)}$$

An **AVL tree** (Adelson-Velsky and Landis, 1962) requires $\text{bf} \in \{-1, 0, 1\}$ at every node. That is enough to keep the tree short: the fewest nodes an AVL tree of height $h$ can have is

$$N(h) = N(h-1) + N(h-2) + 1, \quad N(0) = 1,\ N(1) = 2$$

giving 1, 2, 4, 7, 12, 20, 33, 54, … These grow like Fibonacci numbers, so the height is at most about $1.44 \log_2 n$.

## Rotations

When an insert makes some node's balance factor $+2$ or $-2$, the tree is fixed with **rotations**. A rotation re-links three nodes in $O(1)$ time and keeps the inorder (sorted) order of the keys. There are four cases, named by the path from the unbalanced node down to the new key:

| Path | Example insert order | Fix |
|---|---|---|
| left-left | 30, 20, 10 | single right rotation |
| right-right | 10, 20, 30 | single left rotation |
| left-right | 30, 10, 20 | left rotation at the child, then right rotation |
| right-left | 10, 30, 20 | right rotation at the child, then left rotation |

In each case the middle key (20) becomes the root of the subtree with 10 and 30 as its children. After an insert, at most one single or double rotation is needed.

```cpp
Node* rotateRight(Node* y) {
    Node* x = y->left;
    y->left = x->right;   // x's right subtree moves under y
    x->right = y;
    update(y); update(x); // recompute heights
    return x;             // new subtree root
}
```

## Red-black trees

A **red-black tree** colours each node red or black and keeps these rules:

1. The root is black.
2. A red node has no red child.
3. Every path from a node down to an empty leaf passes the same number of black nodes.

Rule 3 makes all paths equally "black", and rule 2 means a path can at most double that with red nodes. So the longest path is at most twice the shortest, and the height is at most $2\log_2(n+1)$. Red-black trees are a little taller than AVL trees but need fewer rotations on insert and delete (recolouring does most of the work), which is why `std::map` and `TreeMap` use them.

## B-trees

On a disk or SSD, reading one block costs far more than comparing keys inside it. A **B-tree** of order $m$ makes each node a whole block holding many keys:

- Each node has at most $m$ children and $m - 1$ keys.
- Each internal node except the root has at least $\lceil m/2 \rceil$ children.
- All leaves are at the same depth.

A node that overflows splits in two and pushes its middle key up; the tree grows at the root, so it stays perfectly level. With branching factor $b$, a tree of $n$ keys has about $\lceil \log_b n \rceil$ levels. With $b = 1000$, a billion keys need only 3 levels, so 3 disk reads. Databases and file systems use B-trees (usually the B+ tree variant, with all records in the leaves).

## Worked example

Insert 10, 20, 30 into an empty AVL tree. After 30, node 10 has an empty left subtree (height $-1$) and a right subtree of height 1, so $\text{bf} = -2$. The path to 30 is right-right, so rotate left at 10: 20 becomes the root, 10 its left child and 30 its right child. All balance factors are now 0 and the inorder order is still 10, 20, 30.

## Recap

- Plain BSTs can degrade to $O(n)$; balanced trees guarantee $O(\log n)$.
- AVL: $|\text{bf}| \le 1$; minimum nodes $N(h) = N(h-1) + N(h-2) + 1$.
- Four rotation cases: LL → right, RR → left, LR and RL → double.
- Red-black: height $\le 2\log_2(n+1)$; fewer rotations.
- B-tree of order $m$: up to $m - 1$ keys, at least $\lceil m/2\rceil$ children, about $\lceil\log_b n\rceil$ levels.

## Check yourself

### What does a rotation preserve?
- [ ] The height of every node
- [x] The sorted (inorder) order of the keys
- [ ] The colour of every node
Why: Rotations only re-link nodes so that the BST property still holds.

### Which balance factors are allowed in an AVL tree?
- [ ] Only 0
- [x] $-1$, 0 and 1
- [ ] Any value from $-2$ to 2
Why: A factor of $\pm 2$ triggers a rotation.

### Why do databases use B-trees rather than binary trees?
- [ ] B-trees use less memory
- [x] Each node fills a disk block, so very few blocks are read per search
- [ ] Binary trees cannot be sorted
Why: The tree is only a few levels deep, and each level costs one disk read.

## Final test

### What is the smallest number of nodes an AVL tree of height [[h]] can have (a single node has height 0)?
Given: h = 2..7
- [x] [[pick(h, 1, 2, 4, 7, 12, 20, 33, 54)]]
- [ ] [[2^(h + 1) - 1]]
- [ ] [[h + 1]]
- [ ] [[pick(h, 1, 2, 4, 7, 12, 20, 33, 54) + h]]
Why: $N(h) = N(h-1) + N(h-2) + 1$, starting 1, 2, 4, 7, 12, … gives $N([[h]]) = [[pick(h, 1, 2, 4, 7, 12, 20, 33, 54)]]$. $[[2^(h + 1) - 1]]$ is the most nodes, for a perfect tree.

### A node's left subtree has height [[a]] and its right subtree has height [[b]]. What is its balance factor, and is it AVL-balanced?
Given: a = 0..4; b = 0..4
Require: a != b
- [x] [[a - b]], [[if(abs(a - b) <= 1, "balanced", "needs a rotation")]]
- [ ] [[b - a]], [[if(abs(a - b) <= 1, "balanced", "needs a rotation")]]
- [ ] [[a - b]], [[if(abs(a - b) <= 1, "needs a rotation", "balanced")]]
- [ ] [[a + b]], [[if(a + b <= 1, "balanced", "needs a rotation")]]
Why: $\text{bf} = [[a]] - [[b]] = [[a - b]]$. AVL trees allow $|\text{bf}| \le 1$.

### The keys [[pick(t, 30, 10, 30, 10)*u]], [[pick(t, 20, 20, 10, 30)*u]], [[pick(t, 10, 30, 20, 20)*u]] are inserted, in that order, into an empty AVL tree. Which fix restores balance after the last insert?
Given: t = 0..3; u = 1..5
- [x] [[pick(t, "A single right rotation", "A single left rotation", "A left-right double rotation", "A right-left double rotation")]]
- [ ] [[pick((t + 1) % 4, "A single right rotation", "A single left rotation", "A left-right double rotation", "A right-left double rotation")]]
- [ ] [[pick((t + 2) % 4, "A single right rotation", "A single left rotation", "A left-right double rotation", "A right-left double rotation")]]
- [ ] [[pick((t + 3) % 4, "A single right rotation", "A single left rotation", "A left-right double rotation", "A right-left double rotation")]]
Why: The path from the first key down to the last is [[pick(t, "left-left", "right-right", "left-right", "right-left")]], so the fix is [[pick(t, "a right rotation", "a left rotation", "a left rotation at the child, then a right rotation", "a right rotation at the child, then a left rotation")]]. [[20*u]] ends up as the root.

### A red-black tree holds $[[2^k - 1]]$ keys. What is the most its height can be?
Given: k = 4..20
- [x] [[2*k]]
- [ ] [[k]]
- [ ] [[4*k]]
- [ ] [[2^k]]
Why: Height $\le 2\log_2(n + 1) = 2\log_2 [[2^k]] = 2 \times [[k]] = [[2*k]]$. A perfect binary tree would need only about [[k]] levels.

### In a B-tree of order [[m]], what is the most keys a node can hold, and the fewest children a non-root internal node can have?
Given: m = 4..12
- [x] Max keys: [[m - 1]]; min children: [[ceil(m/2)]]
- [ ] Max keys: [[m]]; min children: [[ceil(m/2)]]
- [ ] Max keys: [[m - 1]]; min children: [[m - 1]]
- [ ] Max keys: [[ceil(m/2) - 1]]; min children: [[m]]
Why: A node has up to $m = [[m]]$ children, separated by $m - 1 = [[m - 1]]$ keys, and must keep at least $\lceil m/2 \rceil = [[ceil(m/2)]]$ children.

### A B-tree with a branching factor of $10^{[[d]]}$ indexes $10^{[[e]]}$ keys. About how many levels does it need?
Given: e = one of 6, 8, 9, 12; d = one of 2, 3
- [x] [[ceil(e/d)]]
- [ ] [[round(e*3.322)]]
- [ ] [[e]]
- [ ] [[ceil(e/d) + 2]]
Why: Levels $\approx \lceil \log_b n \rceil = \lceil [[e]] / [[d]] \rceil = [[ceil(e/d)]]$. A balanced binary tree would need about $\log_2 10^{[[e]]} \approx [[round(e*3.322)]]$ levels.

### Why does a plain BST need balancing?
- [x] Inserting sorted keys makes it a chain with $O(n)$ search
- [ ] It cannot store duplicate keys
- [ ] Its nodes use too much memory
- [ ] It cannot be traversed in order
Why: Balanced trees guarantee $O(\log n)$ height.

### How long does a single rotation take?
- [x] $O(1)$
- [ ] $O(\log n)$
- [ ] $O(n)$
- [ ] $O(n \log n)$
Why: It changes a fixed number of pointers.

### Which is a rule of red-black trees?
- [ ] Every node is black
- [x] A red node never has a red child
- [ ] All leaves are red
- [ ] The root is red
Why: With equal black counts on every path, this caps the height at twice the minimum.

### Compared with AVL trees, red-black trees…
- [ ] Are always shorter
- [x] Can be a little taller but need fewer rotations on updates
- [ ] Are not search trees
- [ ] Only support search, not insert
Why: AVL is more strictly balanced; red-black does less work per update.

### Which C++ container is usually a red-black tree?
- [ ] `std::vector`
- [x] `std::map`
- [ ] `std::unordered_map`
- [ ] `std::deque`
Why: `unordered_map` is a hash table.

### What happens when a B-tree node overflows?
- [ ] The tree is rebuilt from scratch
- [x] It splits in two and its middle key moves up to the parent
- [ ] The extra key is thrown away
- [ ] A new leaf is added one level lower
Why: Splits can travel up to the root, which is how the tree grows taller.

### Where are all the leaves of a B-tree?
- [x] At the same depth
- [ ] On the right side
- [ ] At random depths
- [ ] In the root
Why: B-trees grow and shrink at the root, so they stay perfectly level.

### In an AVL tree, after inserting 30, 10, 20, which key becomes the root?
- [ ] 10
- [x] 20
- [ ] 30
- [ ] None; the tree stays as it is
Why: A left-right double rotation puts the middle key on top.
