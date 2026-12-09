---
title: Shortest paths and spanning trees
word: Dijkstra's algorithm
week: 13
topic: Dijkstra, Bellman-Ford, minimum spanning trees with Prim and Kruskal
tier: hard
minutes: 8
---
## Core idea

Give each edge of a graph a **weight**: a distance, a travel time, a cable cost. Two classic questions follow. What is the cheapest route from one vertex to another? That is the **shortest-path** problem, solved by your maps app. What is the cheapest set of edges that connects every vertex? That is the **minimum spanning tree** (MST) problem, solved whenever someone lays out a network of roads, pipes or cables.

## Relaxation

Shortest-path algorithms keep a tentative distance $d[v]$ for every vertex, starting at 0 for the source and $\infty$ elsewhere. **Relaxing** an edge $u \to v$ with weight $w$ means checking whether going through $u$ is better:

$$\text{if } d[u] + w < d[v] \text{ then } d[v] = d[u] + w$$

The algorithms differ only in the order in which they relax edges.

## Dijkstra's algorithm

When all weights are non-negative, **Dijkstra's algorithm** repeatedly takes the unfinished vertex with the smallest $d$, marks it finished, and relaxes its outgoing edges. A min-heap priority queue finds that vertex quickly, giving $O((V + E)\log V)$.

```cpp
pq.push({0, s}); dist[s] = 0;
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;          // stale entry
    for (auto [v, w] : adj[u])
        if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }
}
```

It is greedy: once a vertex is finished its distance never changes. A negative edge can break that promise, so Dijkstra can give wrong answers with negative weights.

## Bellman-Ford

**Bellman-Ford** simply relaxes every edge, $V - 1$ times over: $(V-1) \cdot E$ relaxations, $O(VE)$ time. A shortest path uses at most $V - 1$ edges, so that is enough. It works with negative weights, and if a $V$-th pass still improves something, the graph has a **negative cycle** and no shortest path exists. **Floyd–Warshall** finds the distances between all pairs in $O(V^3)$.

## Minimum spanning trees

A **spanning tree** of a connected graph with $V$ vertices uses exactly $V - 1$ edges to connect them all with no cycle. An MST is one of minimum total weight. Both classic algorithms are greedy and rely on the **cut property**: the lightest edge crossing any split of the vertices into two groups is safe to add.

- **Prim's algorithm** grows one tree from a start vertex, always adding the lightest edge that leaves the tree. It looks like Dijkstra, but compares single edge weights, not total distances.
- **Kruskal's algorithm** sorts all edges by weight and adds each one unless it would make a cycle. A **union-find** structure checks for cycles almost in $O(1)$, so the sort dominates: $O(E \log E)$.

A shortest-path tree and an MST are different things in general: one minimises each route from the source, the other the total cost.

## Worked example

Edges: A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 2. **Dijkstra from A**: finish A (0); C gets 2, B gets 4. Finish C (2): B improves to 3, D gets 10, E gets 12. Finish B (3): D improves to 8. Finish D (8): E improves to 10. Finish E. **Kruskal**: B–C 1, A–C 2, D–E 2, skip A–B 4 (cycle), B–D 5: total 10 with 4 edges.

## Recap

- Relax: $d[v] = \min(d[v], d[u] + w)$.
- Dijkstra: non-negative weights, priority queue, $O((V+E)\log V)$.
- Bellman-Ford: $(V-1)\cdot E$ relaxations, handles negative edges, detects negative cycles.
- MST: $V - 1$ edges; Prim grows a tree, Kruskal adds sorted edges with union-find.

## Check yourself

### When can Dijkstra's algorithm give a wrong answer?
- [ ] On undirected graphs
- [x] When some edge weights are negative
- [ ] When the graph has cycles
Why: It assumes a finished vertex can never be improved later.

### How many edges does a spanning tree of $V$ vertices have?
- [ ] $V$
- [x] $V - 1$
- [ ] $V^2$
Why: That is exactly enough to connect $V$ vertices with no cycle.

### What does Kruskal's algorithm use to avoid cycles?
- [ ] A queue
- [x] A union-find structure
- [ ] Recursion
Why: Two endpoints already in the same set would close a cycle.

## Final test

### Edges: A–B [[4*k]], A–C [[2*k]], B–C [[k]], B–D [[5*k]], C–D [[8*k]], C–E [[10*k]], D–E [[2*k]]. What is the shortest distance from A to [[pick(t, "C", "B", "D", "E")]]?
Given: t = 0..3; k = 1..5
- [x] [[pick(t, 2, 3, 8, 10)*k]]
- [ ] [[pick(t, 5, 4, 9, 12)*k]]
- [ ] [[pick(t, 1, 1, 5, 2)*k]]
- [ ] [[pick(t, 4, 5, 10, 8)*k]]
Why: Dijkstra finishes C at [[2*k]], B at [[3*k]] (via C), D at [[8*k]] (via C and B) and E at [[10*k]] (via D).

### Edges: A–B [[4*k]], A–C [[2*k]], B–C [[k]], B–D [[5*k]], C–D [[8*k]], C–E [[10*k]], D–E [[2*k]]. What is the total weight of a minimum spanning tree?
Given: k = 1..9
- [x] [[10*k]]
- [ ] [[32*k]]
- [ ] [[12*k]]
- [ ] [[8*k]]
Why: Kruskal takes B–C [[k]], A–C [[2*k]], D–E [[2*k]], skips A–B (cycle), then B–D [[5*k]]: total [[10*k]]. [[32*k]] is the sum of every edge.

### Edges: A–B [[4*k]], A–C [[2*k]], B–C [[k]], B–D [[5*k]], C–D [[8*k]], C–E [[10*k]], D–E [[2*k]]. In what order does Prim's algorithm starting at [[pick(t, "A", "E", "D")]] add edges?
Given: t = 0..2; k = 1..4
- [x] [[pick(t, "AC, CB, BD, DE", "ED, DB, BC, CA", "DE, DB, BC, CA")]]
- [ ] BC, AC, DE, BD
- [ ] [[pick((t + 1) % 3, "AC, CB, BD, DE", "ED, DB, BC, CA", "DE, DB, BC, CA")]]
- [ ] [[pick(t, "AB, BC, BD, DE", "ED, EC, CB, BA", "DE, DC, CB, BA")]]
Why: Prim always adds the lightest edge leaving the tree built so far. "BC, AC, DE, BD" is Kruskal's order, by weight.

### Bellman-Ford runs on a graph with [[n]] vertices and [[m]] edges. How many edge relaxations does it do (without the extra negative-cycle pass)?
Given: n = 5..20; m = 10..40
Require: m != n - 1
- [x] [[(n - 1)*m]]
- [ ] [[n*m]]
- [ ] [[n - 1 + m]]
- [ ] [[m^2]]
Why: $V - 1 = [[n - 1]]$ passes, each relaxing all [[m]] edges: $[[n - 1]] \times [[m]] = [[(n - 1)*m]]$.

### A connected graph has [[n]] vertices. How many edges does a minimum spanning tree of it have?
Given: n = 6..50
- [x] [[n - 1]]
- [ ] [[n]]
- [ ] [[n*(n - 1)/2]]
- [ ] [[2*n - 2]]
Why: Every spanning tree of $V$ vertices has $V - 1 = [[n - 1]]$ edges.

### Floyd–Warshall finds all-pairs shortest paths on a graph of [[n]] vertices. About how many relaxation steps does it take?
Given: i = 1..10; n = 10*i
- [x] [[n^3]]
- [ ] [[n^2]]
- [ ] [[n*(n - 1)/2]]
- [ ] [[2*n]]
Why: Three nested loops over the vertices: $[[n]]^3 = [[n^3]]$.

### What does relaxing an edge $u \to v$ do?
- [x] Lowers $d[v]$ to $d[u] + w$ if that is smaller
- [ ] Deletes the edge
- [ ] Sets its weight to 0
- [ ] Marks $v$ as finished
Why: It checks whether going through $u$ gives a shorter route to $v$.

### What does Bellman-Ford report if a $V$-th pass still improves a distance?
- [ ] The graph is a tree
- [x] There is a negative cycle reachable from the source
- [ ] The graph is disconnected
- [ ] Dijkstra would have been faster
Why: Without a negative cycle, $V - 1$ passes always suffice.

### What is the running time of Dijkstra with a binary heap?
- [ ] $O(V \cdot E)$
- [x] $O((V + E)\log V)$
- [ ] $O(V^3)$
- [ ] $O(E)$
Why: Each heap operation costs $O(\log V)$.

### Which edge does Prim's algorithm add next?
- [ ] The heaviest edge in the graph
- [x] The lightest edge with exactly one end in the tree
- [ ] The edge closest to the start in distance
- [ ] Any edge that makes no cycle
Why: That is the lightest edge crossing the cut between the tree and the rest.

### What does the cut property say?
- [x] The lightest edge crossing any split of the vertices belongs to some MST
- [ ] The heaviest edge is always in the MST
- [ ] Every edge is in some MST
- [ ] Cutting an edge disconnects the graph
Why: It is why greedy MST algorithms are correct.

### Which is usually the most expensive step of Kruskal's algorithm?
- [x] Sorting the edges
- [ ] The union-find checks
- [ ] Counting the vertices
- [ ] Reading the input
Why: Sorting costs $O(E\log E)$; union-find is almost constant per edge.

### Is the shortest-path tree from a source always a minimum spanning tree?
- [ ] Yes, always
- [x] No; one minimises each route from the source, the other the total weight
- [ ] Only in directed graphs
- [ ] Only with negative weights
Why: They answer different questions and can pick different edges.

### Which algorithm suits a graph with some negative edge weights?
- [ ] Dijkstra
- [x] Bellman-Ford
- [ ] BFS
- [ ] Prim
Why: It doesn't rely on finished vertices staying final.
