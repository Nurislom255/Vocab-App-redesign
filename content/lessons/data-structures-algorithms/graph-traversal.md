---
title: Graphs, BFS and DFS
word: breadth-first search
week: 12
topic: Graph representations, breadth-first and depth-first search, topological sort
tier: full
minutes: 6
---
## Core idea

A **graph** is a set of vertices joined by edges: road maps, social networks, web links, course prerequisites. Almost every graph algorithm starts by **traversing** the graph, visiting every vertex reachable from a start. The two basic ways are **breadth-first search** (BFS), which spreads out level by level, and **depth-first search** (DFS), which goes as deep as it can before backing up.

## Representing a graph

With $V$ vertices and $E$ edges:

- An **adjacency matrix** is a $V \times V$ table with a 1 where an edge exists. Checking one edge is $O(1)$, but it takes $V^2$ space, wasteful for sparse graphs.
- An **adjacency list** stores, for each vertex, a list of its neighbours. It takes $O(V + E)$ space; an undirected edge appears in both endpoints' lists, so there are $2E$ entries.

## BFS

BFS uses a **queue**. Mark the start visited and enqueue it; then repeatedly dequeue a vertex and enqueue each unvisited neighbour, marking it visited.

```cpp
std::queue<int> q; q.push(s); seen[s] = true;
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u])
        if (!seen[v]) { seen[v] = true; q.push(v); }
}
```

Vertices come out in order of distance (number of edges) from the start, so BFS finds **shortest paths in unweighted graphs**.

## DFS

DFS uses a **stack**, usually the call stack through recursion: visit a vertex, then recursively visit each unvisited neighbour in turn. DFS is the basis for finding cycles, connected components and topological orders.

Both BFS and DFS take $O(V + E)$ with adjacency lists: every vertex is visited once and every edge is looked at a constant number of times. The "visited" marks stop them from looping forever on cycles.

## Topological sort

In a **directed acyclic graph** (DAG) such as course prerequisites, a **topological order** lists the vertices so that every edge points forward. Kahn's algorithm repeatedly removes a vertex with no incoming edges; alternatively, list vertices in reverse order of when DFS finishes them. A graph with a cycle has no topological order.

## Worked example

Edges A–B, A–C, B–D, C–D, C–E, D–F, E–F, with neighbours taken alphabetically. BFS from A: A, then B and C, then D (from B) and E (from C), then F: **A B C D E F**. DFS from A: A → B → D → C → E → F: **A B D C E F**.

## Recap

- Matrix: $V^2$ space, $O(1)$ edge check. List: $O(V+E)$ space.
- BFS: queue, level by level, shortest paths when unweighted.
- DFS: stack or recursion, deep first; cycles and components.
- Both $O(V + E)$. Topological order exists only in a DAG.

## Check yourself

### Which data structure drives BFS?
- [x] A queue
- [ ] A stack
- [ ] A heap
Why: First in, first out gives level-by-level order.

### Why does a traversal mark vertices as visited?
- [ ] To sort them
- [x] So it never processes a vertex twice or loops around a cycle
- [ ] To count edges
Why: Without marks, a cycle would be followed forever.

### Which graphs have a topological order?
- [ ] All graphs
- [x] Directed acyclic graphs
- [ ] Trees only
Why: A cycle would need some edge to point backwards.

## Final test

### Graph edges: A–B, A–C, B–D, C–D, C–E, D–F, E–F. Neighbours are visited in alphabetical order. What order does BFS from [[pick(t, "A", "F", "C", "B")]] visit the vertices?
Given: t = 0..3
- [x] [[pick(t, "A B C D E F", "F D E B C A", "C A D E B F", "B A D C F E")]]
- [ ] [[pick(t, "A B D C E F", "F D B A C E", "C A B D F E", "B A C D F E")]]
- [ ] [[pick((t + 1) % 4, "A B C D E F", "F D E B C A", "C A D E B F", "B A D C F E")]]
- [ ] [[pick((t + 2) % 4, "A B D C E F", "F D B A C E", "C A B D F E", "B A C D F E")]]
Why: BFS visits all neighbours of the start, then their unvisited neighbours, level by level: [[pick(t, "A B C D E F", "F D E B C A", "C A D E B F", "B A D C F E")]].

### Graph edges: A–B, A–C, B–D, C–D, C–E, D–F, E–F. Neighbours are visited in alphabetical order. What order does recursive DFS from [[pick(t, "A", "F", "C", "B")]] visit the vertices?
Given: t = 0..3
- [x] [[pick(t, "A B D C E F", "F D B A C E", "C A B D F E", "B A C D F E")]]
- [ ] [[pick(t, "A B C D E F", "F D E B C A", "C A D E B F", "B A D C F E")]]
- [ ] [[pick((t + 1) % 4, "A B D C E F", "F D B A C E", "C A B D F E", "B A C D F E")]]
- [ ] [[pick((t + 3) % 4, "A B C D E F", "F D E B C A", "C A D E B F", "B A D C F E")]]
Why: DFS follows the first unvisited neighbour as deep as it can, then backs up: [[pick(t, "A B D C E F", "F D B A C E", "C A B D F E", "B A C D F E")]].

### An undirected graph has [[n]] vertices and [[m]] edges, and no cycles. How many connected components does it have?
Given: n = 10..30; m = 3..7
- [x] [[n - m]]
- [ ] [[m]]
- [ ] [[n - m + 1]]
- [ ] [[n - m - 1]]
Why: Each edge in a forest joins two separate components into one, so $[[n]] - [[m]] = [[n - m]]$ remain.

### An undirected graph with [[V]] vertices and [[E]] edges is stored as adjacency lists. How many entries do the lists hold in total?
Given: V = 20..50; E = 30..90
Require: E != V
- [x] [[2*E]]
- [ ] [[E]]
- [ ] [[V^2]]
- [ ] [[V + E]]
Why: Each edge appears in the lists of both its endpoints: $2 \times [[E]] = [[2*E]]$. An adjacency matrix would have $[[V]]^2 = [[V^2]]$ cells.

### BFS runs on a graph with [[V]] vertices and [[E]] edges stored as adjacency lists. About how many basic steps does it take?
Given: V = one of 1000, 2000, 5000; E = one of 3000, 10000, 20000
- [x] About [[V + E]]
- [ ] About [[V*E]]
- [ ] About [[V^2]]
- [ ] About [[E]]
Why: BFS is $O(V + E)$: each vertex is dequeued once and each adjacency entry is scanned once. $V^2$ is the cost with an adjacency matrix.

### Tasks have these prerequisites: A → C, B → C, C → D, C → E (an arrow means "must come before"). Which is a valid topological order?
Given: t = 0..3
- [x] [[pick(t, "A, B, C, D, E", "B, A, C, D, E", "A, B, C, E, D", "B, A, C, E, D")]]
- [ ] [[pick(t, "A, C, B, D, E", "B, C, A, E, D", "A, B, D, C, E", "B, A, E, C, D")]]
- [ ] [[pick((t + 1) % 4, "A, C, B, D, E", "B, C, A, E, D", "A, B, D, C, E", "B, A, E, C, D")]]
- [ ] [[pick((t + 2) % 4, "A, C, B, D, E", "B, C, A, E, D", "A, B, D, C, E", "B, A, E, C, D")]]
Why: A and B must both come before C, and C before D and E. Each wrong order puts some task before one of its prerequisites.

### Which traversal finds the fewest-edges path from the start in an unweighted graph?
- [x] BFS
- [ ] DFS
- [ ] Both always give the same paths
- [ ] Neither
Why: BFS visits vertices in order of their distance from the start.

### What does DFS use to remember where to go back to?
- [ ] A queue
- [x] A stack, often the recursion call stack
- [ ] A hash table
- [ ] A heap
Why: The most recent branch is resumed first.

### When is an adjacency matrix a good choice?
- [ ] For huge sparse graphs
- [x] For dense graphs, or when edge lookups must be $O(1)$
- [ ] Never
- [ ] Only for trees
Why: It costs $V^2$ space regardless of the number of edges.

### What is the running time of BFS or DFS with adjacency lists?
- [ ] $O(V^2)$
- [x] $O(V + E)$
- [ ] $O(E \log V)$
- [ ] $O(V \cdot E)$
Why: Every vertex and every edge is handled a constant number of times.

### How can you count the connected components of an undirected graph?
- [ ] Count the edges
- [x] Start a BFS or DFS from each unvisited vertex; count how many searches start
- [ ] Count vertices with degree 0
- [ ] Sort the vertices
Why: Each search visits exactly one whole component.

### What does Kahn's algorithm repeatedly remove?
- [x] A vertex with no incoming edges
- [ ] The vertex with the most edges
- [ ] A random edge
- [ ] The last vertex added
Why: Such a vertex has no unmet prerequisites, so it can go next.

### How can DFS detect a cycle in a directed graph?
- [ ] It visits every vertex twice
- [x] It finds an edge to a vertex that is still on the current recursion path
- [ ] It counts the edges
- [ ] It cannot
Why: That "back edge" closes a loop.

### What does "directed acyclic graph" mean?
- [ ] An undirected tree
- [x] Edges have directions and there is no directed cycle
- [ ] Every vertex has one edge
- [ ] A graph with no edges
Why: DAGs model dependencies, like course prerequisites.
