---
title: Dynamic memory in classes
word: deep copy
week: 6
topic: Dynamic memory in classes
tier: hard
minutes: 6
---
## Core idea

Sometimes an object needs memory whose size is known only at run time: a buffer for a file, a resizable list. Such memory comes from the **heap** with `new` and must be given back with `delete`. A class that owns heap memory must manage it carefully, or copies of the object will share and destroy the same memory. The **Rule of Three** tells you exactly what to write.

## new and delete

```cpp
int* p = new int(5);          // one int on the heap
delete p;
int n; cin >> n;
int* a = new int[n];          // an array of n ints
for (int i = 0; i < n; i++) a[i] = i * i;
delete[] a;                   // arrays need delete[]
```

- Every `new` needs exactly one matching `delete` (and `new[]` needs `delete[]`).
- Forgetting it is a **memory leak**: the memory stays reserved until the program ends.
- Deleting twice, or using memory after `delete` (a **dangling pointer**), is undefined behaviour and often crashes.

## A class that owns memory

```cpp
class Buffer {
    int* data;
    int size;
public:
    Buffer(int n) : data(new int[n]), size(n) {
        for (int i = 0; i < n; i++) data[i] = 0;
    }
    ~Buffer() { delete[] data; }          // give the memory back
    int& at(int i) { return data[i]; }
};
```

The destructor frees the memory automatically when the object dies. But copying is now dangerous.

## Shallow vs deep copy

The compiler's default copy copies each member, so it copies the **pointer**, not the array: a **shallow copy**. After `Buffer b = a;`, both objects point to the same array:

- Changing `b.at(0)` also changes `a.at(0)`.
- When both die, the same array is deleted **twice**: a crash.

A **deep copy** gives the new object its own array with the same contents:

```cpp
Buffer(const Buffer& o) : data(new int[o.size]), size(o.size) {
    for (int i = 0; i < size; i++) data[i] = o.data[i];
}
```

## The Rule of Three

If a class needs any one of these, it almost certainly needs all three:

1. a **destructor** (to free the resource),
2. a **copy constructor** (to deep-copy it),
3. a **copy assignment operator** `operator=` (to free the old resource and deep-copy the new one; watch out for `a = a`).

Modern C++ adds move operations (the Rule of Five), and better still, uses `vector` or smart pointers (week 13) so that no hand-written memory code is needed at all.

## Worked example

With the deep-copy constructor: `Buffer a(3); a.at(0) = 7; Buffer b = a; b.at(0) = 9;` leaves `a.at(0)` at 7. With only the default (shallow) copy, it would print 9, and the program would later crash at the double `delete[]`.

## Recap

- `new`/`delete`, `new[]`/`delete[]`, one for one; leaks and dangling pointers are bugs.
- An owning class frees its memory in the destructor.
- Default copy = shallow (shares memory); write a deep copy.
- Rule of Three: destructor, copy constructor, copy assignment together.

## Check yourself

### What happens if you `new` memory and never `delete` it?
- [x] A memory leak
- [ ] The program won't compile
- [ ] It is deleted automatically at the end of the block
Why: Heap memory stays reserved until it is freed.

### How must memory from `new int[10]` be freed?
- [ ] `delete p;`
- [x] `delete[] p;`
- [ ] `free(p[10]);`
Why: Arrays from `new[]` need `delete[]`.

### What does the default copy constructor copy for a pointer member?
- [x] The address, so both objects share the memory
- [ ] The whole array it points to
- [ ] Nothing
Why: That is a shallow copy.

## Final test

### `int* a = new int[[[n]]]; for (int i = 0; i < [[n]]; i++) a[i] = i * [[k]];` What is the sum of all elements?
Given: n = 3..10; k = 2..5
- [x] `[[k*n*(n - 1)/2]]`
- [ ] `[[k*n*(n + 1)/2]]`
- [ ] `[[k*n]]`
- [ ] `[[n*(n - 1)/2]]`
Why: The elements are 0, [[k]], ..., [[k*(n - 1)]]: [[k]] × (0 + 1 + ... + [[n - 1]]) = [[k*n*(n - 1)/2]].

### `Buffer` has [[pick(t, "only the default (shallow) copy", "the deep-copy constructor from the lesson")]]. What does `Buffer a(3); a.at(0) = [[x]]; Buffer b = a; b.at(0) = [[y]]; cout << a.at(0);` print (before the program ends)?
Given: t = 0..1; x = 1..50; y = 51..99
- [x] `[[pick(t, y, x)]]`
- [ ] `[[pick(t, x, y)]]`
- [ ] `0`
- [ ] `[[x + y]]`
Why: [[pick(t, "The shallow copy shares one array, so writing through b changes a too", "The deep copy gives b its own array, so a keeps its value")]].

### A function runs `int* p = new int[[[n]]];` on each of [[k]] calls and never deletes it. How many ints are leaked?
Given: n = 10..100 step 10; k = 2..9
- [x] [[n*k]]
- [ ] [[n]]
- [ ] [[k]]
- [ ] 0: they are freed when the function returns
Why: The pointer `p` dies at the end of each call, but the heap memory does not: [[k]] × [[n]] = [[n*k]] ints.

### A `Buffer` holds [[n]] ints and uses the deep-copy constructor. After `Buffer b = a; Buffer c = b;`, how many `int` arrays exist on the heap?
Given: n = 2..20
- [x] 3
- [ ] 1
- [ ] [[3*n]]
- [ ] [[n]]
Why: Each deep copy allocates its own array, so `a`, `b` and `c` each own one (of [[n]] ints each).

### With only the shallow default copy, `Buffer a([[n]]); { Buffer b = a; }` then `a.at(0)` is read. What is wrong?
Given: k = 2..3; n = 2..9
- [x] `b`'s destructor already deleted the shared array, so `a` now holds a dangling pointer
- [ ] Nothing; `a` has its own copy
- [ ] The code doesn't compile
- [ ] `a` is deleted [[k]] times immediately
Why: Both objects share one array; when `b` dies at the end of the block, `delete[]` frees it out from under `a`.

### A class `[[pick(c, "Buffer", "Image", "Matrix")]]` with a pointer member defines [[pick(t, "a destructor", "a copy constructor", "a copy assignment operator")]] because it owns heap memory. By the Rule of Three, what else should it define?
Given: t = 0..2; c = 0..2
- [x] [[pick(t, "A copy constructor and a copy assignment operator", "A destructor and a copy assignment operator", "A destructor and a copy constructor")]]
- [ ] Nothing else
- [ ] Only a default constructor
- [ ] A static member
Why: Destructor, copy constructor and copy assignment come as a set: needing one means the class manages a resource.

### What is a dangling pointer?
- [x] A pointer to memory that has already been freed
- [ ] A pointer set to `nullptr`
- [ ] A pointer to a static member
- [ ] A pointer that was never declared
Why: Using it is undefined behaviour.

### What is the heap?
- [ ] The place for local variables
- [x] Memory you request at run time with `new` and release with `delete`
- [ ] The program's code
- [ ] A sorted array
Why: Its size can be decided while the program runs.

### Why is deleting the same memory twice a bug?
- [ ] It isn't
- [x] It is undefined behaviour and often crashes the program
- [ ] It leaks memory
- [ ] It makes a deep copy
Why: The memory may already belong to something else.

### What does a deep copy do?
- [ ] Copies only the pointer
- [x] Allocates new memory and copies the contents into it
- [ ] Deletes the original
- [ ] Shares the memory between objects
Why: Each object then owns its own data.

### What must a copy assignment operator `a = b` do for an owning class?
- [x] Free `a`'s old memory, allocate new memory, copy `b`'s contents, and handle `a = a` safely
- [ ] Only copy the pointer
- [ ] Nothing; the default is fine
- [ ] Delete `b`
Why: Otherwise it leaks the old memory or shares the new.

### What is the simplest way to avoid writing the Rule of Three yourself?
- [ ] Never copy objects
- [x] Use `vector` or smart pointers, which manage memory for you
- [ ] Make all members public
- [ ] Use global arrays
Why: These standard classes already copy and free correctly.

### Where is a class's heap memory usually freed?
- [x] In its destructor
- [ ] In its constructor
- [ ] In `main`
- [ ] Never
Why: The destructor runs automatically when the object dies.

### What does `delete p;` do to the pointer variable `p` itself?
- [ ] Sets it to `nullptr` automatically
- [x] Nothing: `p` still holds the old address
- [ ] Deletes the variable
- [ ] Makes a copy
Why: That's why `p` is dangling afterwards; set it to `nullptr` yourself if you keep it.
