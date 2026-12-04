---
title: Linked lists
word: linked list
week: 3
topic: Linked lists
tier: full
minutes: 5
---
## Core idea

A **linked list** stores each element in its own **node**, which also holds a pointer to the next node. Nodes can be anywhere in memory, so inserting or removing at a known place takes $O(1)$: just relink pointers, no shifting. The price: no instant indexing.

## Singly linked lists

```cpp
struct Node { int value; Node* next; };
Node* head = nullptr;

void pushFront(int x) { head = new Node{x, head}; }      // O(1)

int at(int k) {                                         // O(k): walk from the head
    Node* p = head;
    for (int i = 0; i < k; i++) p = p->next;
    return p->value;
}
```

Removing the node after `p`: `Node* d = p->next; p->next = d->next; delete d;` changes one pointer. Keeping a **tail** pointer makes appending at the end $O(1)$ too.

## Doubly and circular lists

- A **doubly linked list** node also has `prev`, so you can walk backwards and remove a node knowing only that node. Removing it updates two pointers: `prev->next` and `next->prev`. `std::list` is doubly linked.
- In a **circular list** the last node points back to the first: good for round-robin turns.

## Iterators

An **iterator** hides the walking: `for (auto it = lst.begin(); it != lst.end(); ++it)`. Inserting into a `std::list` doesn't invalidate other iterators, unlike a `vector` that may reallocate.

## Costs

| Operation | Singly | Doubly | Vector |
|---|---|---|---|
| access index $k$ | $O(k)$ | $O(k)$ | $O(1)$ |
| insert/remove at head | $O(1)$ | $O(1)$ | $O(n)$ |
| insert/remove at a known node | $O(1)$ after it | $O(1)$ | $O(n)$ |
| memory per element | value + 1 pointer | value + 2 pointers | value |

## Worked example

`pushFront(3); pushFront(7); pushFront(5);` builds 5 → 7 → 3. `at(1)` follows one `next` and returns 7.

## Recap

- Nodes with pointers; no shifting, no direct indexing.
- Head insert $O(1)$; index $k$ costs $k$ steps.
- Doubly: walk both ways, $O(1)$ removal of a given node.
- Extra memory for pointers; worse cache behaviour than arrays.

## Check yourself

### What does `pushFront` do to the order of elements?
- [x] Puts each new element before all others
- [ ] Appends at the end
- [ ] Sorts the list
Why: The newest element becomes the head.

### What extra does a doubly linked node store?
- [ ] Its index
- [x] A pointer to the previous node
- [ ] A copy of the value
Why: That enables walking backwards.

### Why is indexing slow in a linked list?
- [x] You must follow pointers from the head
- [ ] Values are compressed
- [ ] Nodes are sorted
Why: Nodes aren't contiguous.

## Final test

### Starting with an empty list, `pushFront([[a]]); pushFront([[b]]); pushFront([[c]]); pushFront([[d]]);` What does printing from the head give?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39
- [x] `[[d]] [[c]] [[b]] [[a]]`
- [ ] `[[a]] [[b]] [[c]] [[d]]`
- [ ] `[[d]] [[a]] [[b]] [[c]]`
- [ ] `[[a]] [[d]] [[c]] [[b]]`
Why: Each push puts its value in front, so the last one pushed is the head.

### How many `next` pointers does `at([[k]])` follow in a list of [[n]] nodes?
Given: k = 0..30; n = 31..60
- [x] [[k]]
- [ ] [[k + 1]]
- [ ] 1
- [ ] [[n - k]]
Why: Index 0 is the head itself; each step moves one node.

### What does [[pick(t, "inserting at the head of a singly linked list", "appending at the tail of a singly linked list with no tail pointer", "removing a given node from a doubly linked list", "finding a value in an unsorted list", "appending at the tail when a tail pointer is kept", "reading the element at index n/2")]] cost?
Given: t = 0..5
- [x] $[[pick(t, "O(1)", "O(n)", "O(1)", "O(n)", "O(1)", "O(n)")]]$
- [ ] $[[pick(t, "O(n)", "O(1)", "O(n)", "O(1)", "O(n)", "O(1)")]]$
- [ ] $[[pick(t, "O(\log n)", "O(\log n)", "O(\log n)", "O(\log n)", "O(\log n)", "O(\log n)")]]$
- [ ] $[[pick(t, "O(n^2)", "O(n^2)", "O(n^2)", "O(n \log n)", "O(n^2)", "O(n^2)")]]$
Why: Relinking a known place is constant; anything that must walk the list is linear.

### A circular list has nodes numbered 0 to [[n - 1]]. Starting at node [[s]], where are you after following `next` [[m]] times?
Given: n = 4..12; s = 0..3; m = 5..40
- [x] Node [[(s + m) % n]]
- [ ] Node [[min(s + m, n - 1)]]
- [ ] Node [[m % n]]
- [ ] Node [[(s + m + 1) % n]]
Why: The list wraps around: $([[s]] + [[m]]) \bmod [[n]] = [[(s + m) % n]]$.

### How many pointer fields must change to [[pick(t, "remove a middle node from a singly linked list (given the node before it)", "remove a middle node from a doubly linked list", "insert a new node at the head of a singly linked list (counting the head pointer)", "insert a new node between two nodes of a doubly linked list (counting the new node's own pointers)")]]?
Given: t = 0..3
- [x] [[pick(t, 1, 2, 2, 4)]]
- [ ] [[pick(t, 2, 1, 1, 2)]]
- [ ] [[pick(t, 3, 4, 3, 3)]]
- [ ] [[pick(t, 4, 3, 4, 1)]]
Why: [[pick(t, "Only prev->next skips the removed node", "prev->next and next->prev", "The new node's next and the head pointer", "The new node's prev and next, plus the neighbours' next and prev")]].

### Ignoring padding, how many bytes do [[n]] `int` values (4 bytes) use in a [[pick(t, "singly", "doubly")]] linked list with 8-byte pointers?
Given: n = 10..100 step 10; t = 0..1
- [x] [[n*pick(t, 12, 20)]]
- [ ] [[n*4]]
- [ ] [[n*pick(t, 20, 12)]]
- [ ] [[n*8]]
Why: Each node holds 4 bytes of data plus [[pick(t, "one", "two")]] 8-byte pointer[[pick(t, "", "s")]]: [[pick(t, 12, 20)]] bytes × [[n]].

### When is a linked list better than a vector?
- [x] For many insertions and removals at known positions, when indexing isn't needed
- [ ] For random access by index
- [ ] For sorting with binary search
- [ ] Always
Why: Relinking beats shifting there.

### What marks the end of a singly linked list?
- [ ] A zero value
- [x] A `next` pointer equal to `nullptr`
- [ ] The head pointer
- [ ] A special node type
Why: Walking stops there.

### What is a common bug when removing a node?
- [ ] Changing too few values
- [x] Losing the rest of the list, or forgetting to `delete` the node
- [ ] Sorting the list
- [ ] Using an iterator
Why: Relink first, then free.

### Why can't binary search be used efficiently on a linked list?
- [ ] Lists can't be sorted
- [x] Reaching the middle takes $O(n)$ steps
- [ ] Lists have no middle
- [ ] Binary search needs pointers
Why: There is no $O(1)$ indexing.

### What is a circular list useful for?
- [ ] Sorting
- [x] Cycling through items repeatedly, like players' turns
- [ ] Binary search
- [ ] Hashing
Why: The last node leads back to the first.

### Does inserting into a `std::list` invalidate iterators to other elements?
- [ ] Yes, always
- [x] No
- [ ] Only at the head
- [ ] Only for doubly linked lists
Why: Other nodes don't move in memory.

### Why do linked lists have worse cache behaviour than arrays?
- [x] Their nodes are scattered in memory
- [ ] They are larger
- [ ] They use more CPU instructions to add
- [ ] They don't
Why: Each pointer jump can miss the cache.

### What is a sentinel (dummy) node?
- [ ] A deleted node
- [x] An extra node at the start or end that removes special cases
- [ ] The largest value
- [ ] A node with no value type
Why: The list is never truly empty, so code is simpler.
