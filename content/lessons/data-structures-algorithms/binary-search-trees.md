---
title: Trees and binary search trees
word: binary search tree
week: 9
topic: Binary search trees
tier: full
minutes: 5
---
## Core idea

A **binary search tree** (BST) keeps keys in sorted order in a binary tree: for every node, all keys in its **left** subtree are smaller and all keys in its **right** subtree are larger. Searching follows one path from the root, like binary search, but the tree also allows fast insertions and deletions.

## Searching and inserting

```cpp
Node* find(Node* t, int k) {
    while (t && t->key != k) t = (k < t->key) ? t->left : t->right;
    return t;
}
```

Insert by searching for the key and attaching a new leaf where the search fell off the tree. Both cost $O(h)$, where $h$ is the tree's height.

## Shape depends on insertion order

- Inserting 50, 30, 70, 20, 40, 60, 80 gives a perfect tree of height 2.
- Inserting 10, 20, 30, 40, 50 gives a chain of height 4: every operation becomes $O(n)$.

A random insertion order gives height $O(\log n)$ on average; week 10's balanced trees guarantee it. With $n$ keys the height is at least $\lfloor \log_2 n \rfloor$ and at most $n - 1$.

## Traversals

**Inorder** traversal (left, node, right) visits the keys in **sorted order**: an $O(n)$ way to list them. Preorder copies a tree; postorder deletes one safely.

## Deleting

1. **Leaf**: just remove it.
2. **One child**: replace the node by its child.
3. **Two children**: replace its key with its **inorder successor** (the smallest key in its right subtree), then delete that successor node, which has at most one child.

## Other operations

The minimum is the leftmost node, the maximum the rightmost. The number of different BST shapes for $n$ keys is the **Catalan number**: 1, 2, 5, 14, 42, 132, …

## Worked example

In the tree from 50, 30, 70, 20, 40, 60, 80, deleting 50 (two children) replaces it with 60, the smallest key in its right subtree.

## Recap

- Left < node < right; search and insert in $O(h)$.
- Height depends on insertion order: $\log_2 n$ to $n - 1$.
- Inorder traversal = sorted order.
- Delete: leaf, one child, or two children (use the inorder successor).

## Check yourself

### Which traversal of a BST gives sorted order?
- [ ] Preorder
- [x] Inorder
- [ ] Postorder
Why: Left subtree, node, right subtree.

### What makes a BST degenerate into a chain?
- [x] Inserting keys in sorted order
- [ ] Inserting random keys
- [ ] Deleting the root
Why: Each key goes to the right of the previous one.

### Where is the minimum key in a BST?
- [x] At the leftmost node
- [ ] At the root
- [ ] At the rightmost leaf
Why: Keep going left from the root.

## Final test

### Keys are inserted into an empty BST in the order [[pick(t, "50, 30, 70, 20, 40, 60, 80", "10, 20, 30, 40, 50", "40, 20, 60, 10, 30, 50", "30, 10, 20, 50, 40, 60", "25, 15, 10, 5, 30", "5, 4, 3, 2, 1, 6")]]. What is the height of the tree (in edges)?
Given: t = 0..5
- [x] [[pick(t, 2, 4, 2, 2, 3, 4)]]
- [ ] [[pick(t, 3, 5, 3, 3, 4, 5)]]
- [ ] [[pick(t, 6, 2, 5, 5, 4, 2)]]
- [ ] [[pick(t, 1, 3, 1, 4, 2, 3)]]
Why: Follow each key's path from the root; the height is the longest root-to-leaf path.

### In the BST built from 50, 30, 70, 20, 40, 60, 80, how many keys are compared when searching for [[pick(t, 50, 30, 70, 20, 40, 60, 80, 45, 65)]]?
Given: t = 0..8
- [x] [[pick(t, 1, 2, 2, 3, 3, 3, 3, 3, 3)]]
- [ ] [[pick(t, 2, 3, 3, 4, 4, 4, 4, 4, 4)]]
- [ ] [[pick(t, 7, 7, 7, 7, 7, 7, 7, 7, 7)]]
- [ ] [[pick(t, 4, 1, 1, 1, 2, 2, 2, 2, 2)]]
Why: The search compares one key per level along the path from the root[[pick(t, "", "", "", "", "", "", "", ", then falls off at 40's right child", ", then falls off at 60's right child")]].

### In the BST built from [[50*u]], [[30*u]], [[70*u]], [[20*u]], [[40*u]], [[60*u]], [[80*u]], the key [[pick(t, 50, 30, 70)*u]] is deleted using the inorder successor. Which key replaces it?
Given: t = 0..2; u = 1..3
- [x] [[pick(t, 60, 40, 80)*u]]
- [ ] [[pick(t, 40, 20, 60)*u]]
- [ ] [[pick(t, 70, 50, 50)*u]]
- [ ] [[pick(t, 80, 70, 40)*u]]
Why: The successor is the smallest key in the right subtree of the deleted node.

### Keys [[c]], [[a]], [[d]] and [[b]] are inserted into a BST. What does an inorder traversal print?
Given: a = 1..12; b = 13..25; c = 26..38; d = 39..50
- [x] [[a]] [[b]] [[c]] [[d]]
- [ ] [[c]] [[a]] [[d]] [[b]]
- [ ] [[c]] [[a]] [[b]] [[d]]
- [ ] [[d]] [[c]] [[b]] [[a]]
Why: Inorder always lists a BST's keys in sorted order.

### A BST has [[n]] keys. What is its [[pick(t, "smallest possible", "largest possible")]] height?
Given: n = one of 7, 10, 15, 20, 31, 50, 100; t = 0..1
- [x] [[pick(t, floor(log10(n)/log10(2)), n - 1)]]
- [ ] [[pick(t, n - 1, floor(log10(n)/log10(2)))]]
- [ ] [[pick(t, ceil(n/2), n)]]
- [ ] [[pick(t, floor(log10(n)/log10(2)) + 2, n + 1)]]
Why: [[pick(t, "A complete tree packs 2^d nodes per level", "A chain puts one key per level")]].

### How many differently shaped BSTs can hold [[n]] distinct keys?
Given: n = 2..7
- [x] [[pick(n - 2, 2, 5, 14, 42, 132, 429)]]
- [ ] [[pick(n - 2, 2, 6, 24, 120, 720, 5040)]]
- [ ] [[2^n]]
- [ ] [[n*(n - 1)]]
Why: Catalan numbers: 1, 1, 2, 5, 14, 42, 132, 429, …

### What is the BST property?
- [x] Every key in a node's left subtree is smaller and every key in its right subtree is larger
- [ ] The tree is complete
- [ ] Each parent is larger than its children
- [ ] All leaves are at the same depth
Why: The heap property is the parent–children one.

### What does a BST search cost?
- [ ] $O(1)$
- [x] $O(h)$, where $h$ is the height
- [ ] $O(n \log n)$
- [ ] $O(n^2)$
Why: One comparison per level.

### How do you delete a node with one child?
- [ ] Swap it with the root
- [x] Link its parent directly to its child
- [ ] Delete the whole subtree
- [ ] Replace it with the maximum key
Why: The child takes its place.

### Why use the inorder successor when deleting a node with two children?
- [x] It is the next larger key, so putting it there keeps the BST property
- [ ] It is always a leaf
- [ ] It is the root
- [ ] It is the largest key
Why: It has at most one child, so removing it is easy.

### Where does insertion attach a new key?
- [ ] At the root
- [x] As a new leaf, where the search for it ended
- [ ] In the middle
- [ ] At the leftmost node
Why: Existing nodes never move on insertion.

### Which traversal deletes a tree safely, freeing children before parents?
- [ ] Preorder
- [ ] Inorder
- [x] Postorder
- [ ] Level order
Why: Children are visited first.

### Why is a BST better than a sorted array for many inserts?
- [x] Inserting doesn't shift other keys
- [ ] It uses less memory
- [ ] Search is faster
- [ ] It doesn't need comparisons
Why: Both search in $O(\log n)$ when balanced, but arrays shift on insert.

### Where is the maximum key in a BST?
- [ ] At the root
- [ ] At the leftmost node
- [x] At the rightmost node
- [ ] At any leaf
Why: Keep going right.
