# Algorithms — Reference Database

Classic algorithms for interview preparation. Each algorithm has JavaScript and
Python implementations. The style follows `js_trainee/`: detailed comments in
both languages explain each step.

## Structure

```
algorithms/
├── sorting/         # sorting algorithms
├── searching/       # search algorithms
├── math/            # numerical algorithms
├── graph/           # graph algorithms
├── dp/              # dynamic programming
├── strings/         # string algorithms
└── data_structures/ # data structures
```

## Complexity tables (worst case unless noted)

### Sorting

| Algorithm | Time       | Space    | Stable | In-place |
| --------- | ---------- | -------- | ------ | -------- |
| Bubble    | O(n²)      | O(1)     | ✅     | ✅       |
| Selection | O(n²)      | O(1)     | ❌     | ✅       |
| Insertion | O(n²)      | O(1)     | ✅     | ✅       |
| Merge     | O(n log n) | O(n)     | ✅     | ❌       |
| Quick     | O(n²)\*    | O(log n) | ❌     | ✅       |
| Heap      | O(n log n) | O(1)     | ❌     | ✅       |
| Counting  | O(n + k)   | O(k)     | ✅     | ❌       |
| Radix     | O(d·(n+k)) | O(n+k)   | ✅     | ❌       |

-   Average quicksort time is O(n log n).

### Searching

| Algorithm     | Time         | Requirement                         |
| ------------- | ------------ | ----------------------------------- |
| Linear        | O(n)         | Any array                           |
| Binary        | O(log n)     | Sorted array                        |
| Jump          | O(√n)        | Sorted array                        |
| Interpolation | O(log log n) | Uniformly distributed values        |
| Exponential   | O(log n)     | Sorted, potentially unbounded array |

### Math

| Algorithm                  | Time           | Purpose                 |
| -------------------------- | -------------- | ----------------------- |
| Fibonacci (memoized)       | O(n)           | nth Fibonacci number    |
| Factorial                  | O(n)           | n!                      |
| GCD (Euclidean)            | O(log min)     | Greatest common divisor |
| Sieve of Eratosthenes      | O(n log log n) | Primes up to n          |
| Fast Power                 | O(log n)       | a^b                     |
| Prime check (Miller–Rabin) | O(k log³ n)    | Primality test          |

### Graph

| Algorithm        | Time           | Purpose                                 |
| ---------------- | -------------- | --------------------------------------- |
| BFS              | O(V + E)       | Shortest path in an unweighted graph    |
| DFS              | O(V + E)       | Traversal, cycles, connected components |
| Dijkstra         | O((V+E) log V) | Shortest path with non-negative weights |
| Bellman–Ford     | O(V·E)         | Shortest path with negative weights     |
| Kruskal MST      | O(E log E)     | Minimum spanning tree                   |
| Topological Sort | O(V + E)       | Ordering vertices in a DAG              |

### Dynamic Programming

| Problem       | Time       | Space  |
| ------------- | ---------- | ------ |
| 0/1 Knapsack  | O(n·W)     | O(n·W) |
| LCS           | O(n·m)     | O(n·m) |
| LIS           | O(n log n) | O(n)   |
| Edit Distance | O(n·m)     | O(n·m) |
| Coin Change   | O(n·amt)   | O(amt) |

### Strings

| Algorithm   | Time       | Purpose                     |
| ----------- | ---------- | --------------------------- |
| KMP         | O(n + m)   | Substring search            |
| Rabin–Karp  | O(n + m)\* | Hash-based substring search |
| Z-algorithm | O(n + m)   | Z-prefix array              |

-   Average time; worst case is O(n·m).

### Data Structures

| Structure   | Access   | Search   | Insert   | Delete   |
| ----------- | -------- | -------- | -------- | -------- |
| Stack       | O(n)     | O(n)     | O(1)     | O(1)     |
| Queue       | O(n)     | O(n)     | O(1)     | O(1)     |
| Linked List | O(n)     | O(n)     | O(1)\*   | O(1)\*   |
| Binary Tree | O(log n) | O(log n) | O(log n) | O(log n) |
| Trie        | O(L)     | O(L)     | O(L)     | O(L)     |
| Union-Find  | -        | α(n)     | α(n)     | -        |

-   When a reference to the node is available. α is the inverse Ackermann
    function (approximately constant).

## Usage

Each file is self-contained. Run `node algorithms/sorting/bubble.js` or
`python algorithms/sorting/bubble.py` to see an example.

## Key ideas

1. **Trade-offs:** time vs. memory, readability vs. speed, simplicity vs.
   generality.
2. **Edge cases:** empty input, one element, duplicates, negative values,
   overflow.
3. **Asymptotic complexity:** always include Big-O in comments; it is a common
   interview question.
